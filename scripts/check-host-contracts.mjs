#!/usr/bin/env node
// Read-only, offline probe of an installed DSH build. No server or user profile.
// Usage: node scripts/check-host-contracts.mjs /absolute/path/to/@deepseek-ai/dsh
import assert from 'node:assert/strict'
import { existsSync, readFileSync } from 'node:fs'
import { readFile, readdir } from 'node:fs/promises'
import { isAbsolute, join, dirname } from 'node:path'
import { fileURLToPath } from 'node:url'
import vm from 'node:vm'
import { build } from 'esbuild'
import { JSDOM, VirtualConsole } from 'jsdom'
import { IDBFactory, IDBKeyRange } from 'fake-indexeddb'

const project = fileURLToPath(new URL('../', import.meta.url))
const host = process.argv[2] ?? process.env.HOST_ROOT
const report = { hostVersion: null, checks: [], claims: null,
  claimsMeaning: 'Observed book progress after an untrusted click, not claimPassage invocation count.', limitations: [
  'JSDOM, not a browser: no layout, animation, focus or trusted-user-event proof.',
  'Private host exports are exposed only in memory; host boot/apply and full UI renderer are not started.',
  'Identity ancestors and plugin-manager slot declaration are checked statically; small mounting/context facades are supplied by this probe.',
  'Tool/Bash rows and the plugin-manager page are statically checked, not rendered; settings menus/modal are closed.',
  'Plugin is built in memory from current src/client.js; lib/client.js freshness is not checked.',
  'Only the supplied installation is tested; this is not proof for other or future versions.',
] }
const check = (name, detail) => report.checks.push({ name, detail })
const read = path => readFile(path, 'utf8')
let dom
try {
  assert.ok(host && isAbsolute(host), 'Pass an absolute DSH installation path (or HOST_ROOT).')
  report.hostVersion = JSON.parse(await read(join(host, 'package.json'))).version
  // Global installs nest the client packages under the dsh package, while a plain
  // `npm install @deepseek-ai/dsh` hoists them next to it. Accept both layouts.
  const siblingScope = dirname(host)
  const packageDir = name => {
    const nested = join(host, 'node_modules/@deepseek-ai', `dsh-${name}`)
    return existsSync(nested) ? nested : join(siblingScope, `dsh-${name}`)
  }
  const client = name => read(join(packageDir(name), 'lib/client.js'))
  const [chat, tool, conversation, manager] = await Promise.all([
    client('client-ui-chat'), client('client-ui-tool'), client('client-ui-conversation'), client('client-ui-plugin-manager'),
  ])
  for (const [source, markers] of [[chat, ['data-chat-node-key', 'data-chat-flow-kind']],
    [tool, ['data-chat-call-id', 'data-tool', 'data-variant', 'data-sample']], [conversation, ['data-conversation-session']]]) {
    for (const marker of markers) assert.ok(source.includes(`"${marker}"`), `Missing host DOM marker: ${marker}`)
  }
  // Minifiers may switch string literals between quotes and backticks, so accept both.
  const q = '["\'`]'
  const config = manager.match(new RegExp(`${q}plugins\\.bundle\\.config${q}:\\s*\\{\\s*kind:\\s*${q}(\\w+)${q},\\s*scope:\\s*${q}(\\w+)${q}`))
  assert.ok(config, 'Missing plugins.bundle.config declaration')
  assert.equal(config[1], 'keyed')
  assert.match(manager, new RegExp(`renderSlot\\(${q}plugins\\.bundle\\.config${q},\\s*\\{\\s*view:\\s*${q}page${q}\\s*\\},\\s*\\{\\s*entryKey:\\s*pkg\\.name`))
  check('static host markers and bundle-config seat', 'chat/tool/conversation markers; keyed config rendered by package name with view=page')

  // Built-in modules ship in the web shell. Through 0.3 the shell bundles the
  // client runtime in one static registry; from 0.4 it keeps three static
  // modules and serves each client package as its own registered bundle
  // (window.__ModuleLoader__.load), so the probe boots a minimal module loader.
  const assets = join(packageDir('web-frontend'), 'dist/assets')
  const candidates = (await readdir(assets)).filter(name => /^index-.*\.js$/.test(name))
  let entry, frontend, legacyRegistry, moduleSystem
  for (const candidate of candidates) {
    const source = await read(join(assets, candidate))
    const legacy = source.match(/function\s+([\w$]+)\(\)\s*\{\s*return\s*\{\s*react:/)
    if (legacy && source.includes('"@deepseek-ai/dsh-client-ui-primitives"')) {
      entry = join(assets, candidate); frontend = source; legacyRegistry = legacy[1]; break
    }
    const modern = source.match(/function\s+([\w$]+)\(\)\s*\{\s*return\s+Object\.values\(\{\s*["'`]@deepseek-ai\/cordis["'`]/)
    if (modern && source.includes('"@deepseek-ai/dsh-client-store"')) {
      entry = join(assets, candidate); frontend = source; moduleSystem = modern[1]
    }
  }
  assert.ok(legacyRegistry || moduleSystem, 'Cannot locate the shipped web static-module registry; probe needs an update')
  // Disable only the final application boot block, never component/module code.
  const boot = /try\s*\{\s*const\s+[\w$]+\s*=\s*document\.getElementById\("root"\)/
  assert.ok(boot.test(frontend), 'Cannot isolate web application boot; refusing to execute shell')
  const shellSource = frontend.replace(boot, match => `if (false) ${match}`)
  const errors = []
  const virtualConsole = new VirtualConsole()
  virtualConsole.on('jsdomError', error => errors.push(error.message))
  dom = new JSDOM('<!doctype html><html><head></head><body></body></html>', {
    url: 'http://host-contract.invalid/', runScripts: 'outside-only', pretendToBeVisual: true, virtualConsole,
  })
  Object.assign(dom.window, {
    TextEncoder, TextDecoder, URL, Blob, setImmediate, clearImmediate,
    indexedDB: new IDBFactory(), IDBKeyRange,
    fetch: () => { throw new Error('Network is forbidden in host-contract probe') },
    console: { ...console, error: error => { if (error?.message !== 'web app: missing #root') errors.push(String(error)) } },
  })
  let modules, hostChatProbe, anchorShellSource = frontend
  if (legacyRegistry) {
    const bundled = await build({ stdin: {
      contents: `${shellSource}\nglobalThis.__hostContracts = ${legacyRegistry}();`, resolveDir: dirname(entry), sourcefile: entry,
    }, bundle: true, write: false, format: 'iife', logLevel: 'silent' })
    vm.runInContext(bundled.outputFiles[0].text, dom.getInternalVMContext(), { filename: entry, timeout: 15000 })
    modules = dom.window.__hostContracts
  } else {
    const bundled = await build({ stdin: {
      contents: `${shellSource}\nglobalThis.__hostStaticModules = ${moduleSystem}();`, resolveDir: dirname(entry), sourcefile: entry,
    }, bundle: true, write: false, format: 'iife', logLevel: 'silent' })
    vm.runInContext(bundled.outputFiles[0].text, dom.getInternalVMContext(), { filename: entry, timeout: 15000 })
    const staticModules = new Map(dom.window.__hostStaticModules.map(module => [module.id, module.factory()]))
    const registrations = new Map()
    const executed = new Set()
    const materialized = new Map()
    const materializing = new Set()
    const provides = new Map()
    const regKey = (id, chunk) => `${id}\u0000${chunk ?? ''}`
    dom.window.__ModuleLoader__ = { load(registration) {
      assert.ok(registration?.id && typeof registration.factory === 'function', 'Invalid host client bundle registration')
      const key = regKey(registration.id, registration.chunk)
      assert.ok(!registrations.has(key), `Duplicate host client bundle registration: ${key}`)
      registrations.set(key, registration)
    } }
    const libDir = short => join(packageDir(short), 'lib')
    const runBundleFile = (short, file, source) => {
      const marker = `${short}\u0000${file}`
      if (executed.has(marker)) return
      executed.add(marker)
      const code = source ?? readFileSync(join(libDir(short), file), 'utf8')
      vm.runInContext(code, dom.getInternalVMContext(), { filename: `${short}/${file}`, timeout: 15000 })
    }
    const loadPackageFiles = short => {
      runBundleFile(short, 'client.js')
      const pkgId = `@deepseek-ai/dsh-${short}`
      const main = registrations.get(regKey(pkgId))
      assert.ok(main, `Missing host client entry for ${pkgId}`)
      for (const dep of main.deps ?? []) {
        if (!dep.startsWith('./')) continue
        const file = dep.slice(2)
        if (existsSync(join(libDir(short), file))) runBundleFile(short, file)
        else assert.ok(registrations.has(regKey(pkgId, file)), `Missing host client chunk ${pkgId} ${file}`)
      }
    }
    const requireIn = (short, spec) => {
      if (spec.startsWith('./')) {
        const pkgId = `@deepseek-ai/dsh-${short}`
        const chunk = spec.slice(2)
        if (!registrations.has(regKey(pkgId, chunk)) && existsSync(join(libDir(short), chunk))) runBundleFile(short, chunk)
        assert.ok(registrations.has(regKey(pkgId, chunk)), `Missing host client chunk ${pkgId} ${chunk}`)
        return materializeChunk(pkgId, chunk, short)
      }
      if (provides.has(spec)) {
        const key = `provide\u0000${spec}`
        const provider = provides.get(spec)
        if (!materialized.has(key)) materialized.set(key, provider.fn(requireIn.bind(null, provider.provider)))
        return materialized.get(key)
      }
      if (staticModules.has(spec)) return staticModules.get(spec)
      const match = spec.match(/^(@deepseek-ai\/dsh-(?:client-)?[\w-]+)(?:\/client)?$/)
      if (match) return materializePackage(match[1].replace(/^@deepseek-ai\/dsh-/, ''))
      throw new Error(`Unexpected host client import: ${spec} (from ${short})`)
    }
    function materializeChunk(pkgId, chunk, short) {
      const key = regKey(pkgId, chunk)
      if (materialized.has(key)) return materialized.get(key)
      assert.ok(!materializing.has(key), `Host client module cycle: ${key}`)
      const registration = registrations.get(key)
      assert.ok(registration, `Missing host client chunk ${key}`)
      materializing.add(key)
      for (const dep of registration.deps ?? []) {
        if (!dep.startsWith('./')) continue
        const file = dep.slice(2)
        if (!registrations.has(regKey(pkgId, file)) && existsSync(join(libDir(short), file))) runBundleFile(short, file)
        materializeChunk(pkgId, file, short)
      }
      const require = spec => requireIn(short, spec)
      require.async = async spec => requireIn(short, spec)
      materialized.set(key, registration.factory(require))
      materializing.delete(key)
      return materialized.get(key)
    }
    function materializePackage(short) {
      const pkgId = `@deepseek-ai/dsh-${short}`
      const key = regKey(pkgId)
      if (materialized.has(key)) return materialized.get(key)
      assert.ok(!materializing.has(key), `Host client module cycle: ${key}`)
      materializing.add(key)
      loadPackageFiles(short)
      const registration = registrations.get(key)
      for (const [name, resolve] of Object.entries(registration.provides ?? {})) provides.set(name, { fn: resolve, provider: short })
      const require = spec => requireIn(short, spec)
      require.async = async spec => requireIn(short, spec)
      materialized.set(key, registration.factory(require))
      materializing.delete(key)
      return materialized.get(key)
    }
    // The immediately tier (ui-react) provides react, react-dom and the virtual
    // list before any other client bundle can resolve them.
    materializePackage('client-ui-react')
    // 0.4 keeps ReasoningRow and registerChatNodeRenderers module-private; expose
    // the shipped definitions from the same factory closure for the probe.
    const chatSource = readFileSync(join(packageDir('client-ui-chat'), 'lib/client.js'), 'utf8')
    assert.equal(chatSource.split('return module.exports').length, 2, 'Unknown host chat factory return shape')
    runBundleFile('client-ui-chat', 'client.js', chatSource.replace('return module.exports',
      'module.exports.__probe = { registerChatNodeRenderers, ReasoningRow }; return module.exports'))
    hostChatProbe = materializePackage('client-ui-chat').__probe
    assert.ok(hostChatProbe?.registerChatNodeRenderers && hostChatProbe?.ReasoningRow, 'Cannot reach host chat renderers')
    const slotsExports = materializePackage('client-ui-slots')
    const primitivesSource = readFileSync(join(packageDir('client-ui-primitives'), 'lib/client.js'), 'utf8')
    const primitivesExports = materializePackage('client-ui-primitives')
    modules = {
      react: requireIn('client-ui-react', 'react'),
      'react/jsx-runtime': requireIn('client-ui-react', 'react/jsx-runtime'),
      'react-dom': requireIn('client-ui-react', 'react-dom'),
      'react-dom/client': requireIn('client-ui-react', 'react-dom/client'),
      '@tanstack/react-virtual': requireIn('client-ui-react', '@tanstack/react-virtual'),
      '@deepseek-ai/dsh-client-ui-primitives': primitivesExports,
      '@deepseek-ai/dsh-client-ui-primitives/client': primitivesExports,
      '@deepseek-ai/dsh-client-ui-slots': slotsExports,
      '@deepseek-ai/dsh-client-ui-slots/client': slotsExports,
      '@deepseek-ai/dsh-client-store': staticModules.get('@deepseek-ai/dsh-client-store'),
      '@deepseek-ai/cordis': staticModules.get('@deepseek-ai/cordis'),
      zod: staticModules.get('zod'),
    }
    anchorShellSource = primitivesSource
  }
  const React = modules.react, h = React.createElement
  const primitives = modules['@deepseek-ai/dsh-client-ui-primitives']
  for (const name of ['DisclosureRow', 'TextShimmer', 'Switch', 'Button', 'Input', 'Menu', 'Modal', 'IconChevronDownOutlineRegular']) {
    assert.ok(primitives[name], `Missing real primitive ${name}`)
  }
  const core = new modules['@deepseek-ai/dsh-client-ui-slots'].SlotCore()
  const disposers = [], waiting = new Map()
  const register = (options, component) => {
    const off = core.register(options, component)
    disposers.push(off)
    for (const [name, callback] of waiting) if (core.spec(name)) { waiting.delete(name); callback() }
    return off
  }
  const ctx = {
    slots: { register, registerFactory: (...args) => { const off = core.registerFactory(...args); disposers.push(off); return off },
      inject: (name, callback) => core.spec(name) ? callback() : waiting.set(name, callback) },
    effect: callback => { const off = callback(); if (typeof off === 'function') disposers.push(off) },
    locale: { register: () => () => {}, bind: () => key => key },
    inject: () => {}, get: () => undefined,
  }
  // These two outer seats belong to much larger application trees. Their declarations
  // are checked in the original builds; all subsequent registrations use real SlotCore.
  assert.match(chat, /["'`]conversation\.chat\.node["'`]:\s*\{\s*kind:\s*["'`]keyed["'`],\s*scope:\s*["'`]session["'`](?:\s*[,}])/)
  register({ name: 'root', children: {
    'conversation.chat.node': { kind: 'keyed', scope: 'session' },
    'plugins.bundle.config': { kind: config[1], scope: config[2] },
  } }, () => null)
  const capture = (source, filename, expose = '') => {
    let definition
    dom.window.__ModuleLoader__ = { load: value => { definition = value } }
    if (expose) {
      assert.equal(source.split('return module.exports;').length, 2, 'Unknown host factory return shape')
      source = source.replace('return module.exports;', `module.exports.__probe = { ${expose} }; return module.exports;`)
    }
    vm.runInContext(source, dom.getInternalVMContext(), { filename, timeout: 10000 })
    assert.ok(definition?.factory, `No module factory captured from ${filename}`)
    const require = name => {
      assert.ok(modules[name], `Unexpected host import: ${name}`)
      return modules[name]
    }
    require.asset = path => `http://host-contract.invalid/assets/${path}` // CSS only; never fetched
    return definition.factory(require)
  }
  const hostChat = legacyRegistry
    ? capture(chat, 'host-chat-client.js', 'registerChatNodeRenderers, ReasoningRow').__probe
    : hostChatProbe
  hostChat.registerChatNodeRenderers(ctx, {}, {})
  assert.equal(core.spec('conversation.chat.reasoning.body')?.kind, 'single')
  assert.ok(core.factory('conversation.chat.reasoning.content'))
  const originalBody = core.entriesOfSlot('conversation.chat.reasoning.body')[0]
  const plugin = await build({ entryPoints: [join(project, 'src/client.js')], bundle: true, write: false,
    loader: { '.epub': 'base64', '.txt': 'base64', '.md': 'text' }, format: 'iife', logLevel: 'silent' })
  capture(plugin.outputFiles[0].text, 'novel-client-source.js').apply(ctx)
  const body = core.entriesOfSlot('conversation.chat.reasoning.body')[0]
  assert.notEqual(body, originalBody, 'Plugin body must shadow, not replace/delete, host body')
  assert.ok(core.entries('conversation.chat.reasoning.body').includes(originalBody))
  const settings = core.entriesOfSlot('plugins.bundle.config').find(entry => entry.options.key === '@gongfpp/dsh-novel-fish')
  assert.ok(settings)
  check('real SlotCore registrations', 'host registerChatNodeRenderers + plugin apply; body priority shadowing, content Factory and package-keyed settings')

  const injected = settings.inject()
  const state = injected.hooks.novelState
  await new Promise((resolve, reject) => {
    const timer = setTimeout(() => { off(); reject(new Error('IndexedDB hydration timed out')) }, 3000)
    const ready = () => { if (state.getSnapshot().hydrated) { clearTimeout(timer); off(); resolve() } }
    const off = state.subscribe(ready); ready()
  })
  assert.equal(state.getSnapshot().error, null)
  await injected.onSetOption('mainTitle', 'Contract title')
  await injected.onSetOption('extraTitle', 'Contract summary')
  await injected.onSetOption('enabled', false)
  const book = await injected.onImportFile({ name: 'contract.txt', arrayBuffer: async () => new TextEncoder().encode('Contract novel passage.').buffer })
  await injected.onSelectBook(book.id)
  const hooks = sources => Object.fromEntries(Object.entries(sources).map(([key, source]) => [
    modules['@deepseek-ai/dsh-client-ui-slots'].standardHookPropName(key),
    select => select(React.useSyncExternalStore(source.subscribe, source.getSnapshot)),
  ]))
  const t = key => key
  const slotCalls = []
  const renderFactorySlot = (name, props) => {
    slotCalls.push({ name, ...props })
    const factory = core.factory(name)
    assert.ok(factory, `Unknown Factory ${name}`)
    return h(factory.component, { ...props, t })
  }
  function ReasoningProbe() {
    const [expanded, setExpanded] = React.useState(false)
    return h(hostChat.ReasoningRow, {
      text: 'Native summary\n\nNative reasoning', running: true, t,
      usePresentation: select => select({ settledReasoningPreview: true }),
      useDisclosure: () => ({ expanded, toggle: () => setExpanded(value => !value) }),
      renderSlot: (name, props) => {
        assert.equal(name, 'conversation.chat.reasoning.body')
        const values = body.inject()
        return h(body.component, { ...props, sessionId: 'probe-session', ...hooks(values.hooks), renderFactorySlot, t })
      },
    })
  }
  const mount = dom.window.document.createElement('main')
  dom.window.document.body.append(mount)
  const root = modules['react-dom/client'].createRoot(mount)
  const flush = callback => modules['react-dom'].flushSync(callback)
  const render = () => flush(() => root.render(h(React.Fragment, null,
    h('div', { 'data-conversation-session': 'probe-session' },
      h('div', { 'data-chat-flow-kind': 'assistant-step', 'data-chat-node-key': 'probe-node' }, h(ReasoningProbe))),
    h(settings.component, { ...injected, ...hooks(injected.hooks), t, view: 'page' }),
  )))
  render()
  await new Promise(resolve => setTimeout(resolve, 25))
  const header = mount.querySelector('[data-disclosure-row]')
  assert.ok(header)
  assert.equal(header.getAttribute('role'), 'button')
  assert.equal(header.getAttribute('aria-expanded'), 'false')
  const nativeNodes = [...header.querySelectorAll('*')]
  const glyphs = [...header.querySelectorAll('svg')]
  const nativeGlyphs = glyphs.map(node => node.outerHTML)
  assert.ok(glyphs.length > 0)
  await injected.onSetOption('enabled', true)
  await new Promise(resolve => setTimeout(resolve, 25))
  assert.deepEqual([...header.querySelectorAll('*')], nativeNodes, 'Adapter must preserve native elements')
  assert.deepEqual(glyphs.map(node => node.outerHTML), nativeGlyphs, 'Adapter must not change native SVGs')
  assert.ok(header.textContent.includes('Contract title'))
  assert.ok(header.textContent.includes('Contract summary'))
  assert.deepEqual([...header.querySelectorAll('[data-shimmer-text]')].map(el => el.getAttribute('data-shimmer-text')), ['Contract title', 'Contract summary'])
  assert.equal(mount.querySelectorAll('[data-novel-append]').length, 0)
  check('real ReasoningRow / DisclosureRow / TextShimmer', 'plugin changes both native text and shimmer layers on actual shipped components; native SVGs remain')
  // This event is intentionally untrusted: it opens React's host row but must never claim a passage.
  flush(() => header.dispatchEvent(new dom.window.MouseEvent('click', { bubbles: true })))
  await new Promise(resolve => setTimeout(resolve, 25))
  assert.equal(header.getAttribute('aria-expanded'), 'true')
  assert.ok(slotCalls.some(call => call.name === 'conversation.chat.reasoning.content' && call.text === 'Native summary\n\nNative reasoning' && call.running === true))
  assert.ok(mount.querySelector('[data-novel-original]').textContent.includes('Native reasoning'))
  report.claims = state.getSnapshot().books.find(item => item.id === book.id).progress
  assert.equal(report.claims, 0, 'Untrusted DOM click must not advance book progress')
  check('untrusted-event guard', 'actual host click expands the row but imported in-memory book progress stays at zero; no trusted input is simulated')
  assert.ok(mount.querySelector('[data-novel-settings] button'))
  assert.ok(mount.querySelector('[data-novel-settings] input[type="file"]'))
  check('real body Factory props and settings primitives', 'host row passes text/running; plugin calls actual MarkdownText Factory; settings mounts with real controls and memory IndexedDB')
  await injected.onSetOption('enabled', false)
  await new Promise(resolve => setTimeout(resolve, 25))
  assert.ok(header.textContent.includes('message.think'), 'Disabling must restore native title')
  assert.equal(mount.querySelector('[data-novel-target]'), null)
  check('restore on disable', 'native title restored and adapter target marker removed')
  // The adapter keeps the native row and only rewrites its text, so it depends on the
  // shipped title layers, disclosure row and folding anchors staying put.
  const anchors = {
    chat: { source: chat, markers: ['data-chat-flow-key', 'data-turn-process-member', 'data-turn-process-hidden', 'data-shimmer-decoration'] },
    conversation: { source: conversation, markers: ['data-conversation-session'] },
    shell: { source: anchorShellSource, markers: ['data-shimmer-text', 'data-disclosure-row'] },
  }
  for (const [name, { source, markers }] of Object.entries(anchors)) {
    for (const marker of markers) assert.ok(source.includes(`"${marker}"`), `Missing ${name} adapter anchor: ${marker}`)
  }
  check('adapter anchors for title layers and fold state', 'shimmer text/decoration, disclosure row, session identity and turn-process fold markers still ship; ambient DOM rescan has a contract to rescan')
  flush(() => root.unmount())
  for (const dispose of disposers.reverse()) dispose()
  assert.deepEqual(errors, [], 'Unexpected host/JSDOM runtime errors')
  report.ok = true
} catch (error) {
  report.ok = false
  report.error = error.stack ?? String(error)
  process.exitCode = 1
} finally {
  dom?.window.close()
  console.log(JSON.stringify(report, null, 2))
}
