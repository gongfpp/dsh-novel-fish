import assert from 'node:assert/strict'
import test from 'node:test'
import { downloadBackup } from '../src/download.js'

function downloadEnvironment(t, clickError) {
  const events = []
  const anchor = {
    click() { events.push('click'); if (clickError) throw clickError },
    remove() { events.push('remove') },
  }
  Object.defineProperty(globalThis, 'document', { configurable: true, value: {
    createElement(tag) { assert.equal(tag, 'a'); return anchor },
    body: { append(node) { assert.equal(node, anchor); events.push('append') } },
  } })
  t.after(() => { delete globalThis.document })
  const create = t.mock.method(URL, 'createObjectURL', () => 'blob:backup')
  const revoke = t.mock.method(URL, 'revokeObjectURL', href => events.push(href))
  const timer = t.mock.method(globalThis, 'setTimeout', () => 1)
  return { events, anchor, create, revoke, timer }
}

test('backup download hands the browser the exact JSON in a dated local file', async t => {
  const { events, anchor, create, revoke, timer } = downloadEnvironment(t)
  const json = '{"title":"小说"}'
  downloadBackup(json)
  assert.deepEqual(events, ['append', 'click', 'remove'])
  assert.equal(anchor.href, 'blob:backup')
  assert.equal(anchor.hidden, true)
  assert.match(anchor.download, /^novel-fish-backup-\d{4}-\d{2}-\d{2}\.json$/)
  const [blob] = create.mock.calls[0].arguments
  assert.equal(blob.type, 'application/json;charset=utf-8')
  assert.equal(await blob.text(), json)
  assert.equal(revoke.mock.callCount(), 0)
  const [cleanup, delay] = timer.mock.calls[0].arguments
  assert.equal(delay, 1000)
  cleanup()
  assert.deepEqual(events, ['append', 'click', 'remove', 'blob:backup'])
})

test('backup download removes its anchor and schedules URL release when the browser refuses the click', t => {
  const blocked = new Error('download blocked')
  const { events, timer } = downloadEnvironment(t, blocked)
  assert.throws(() => downloadBackup('{}'), error => error === blocked)
  assert.deepEqual(events, ['append', 'click', 'remove'])
  timer.mock.calls[0].arguments[0]()
  assert.deepEqual(events, ['append', 'click', 'remove', 'blob:backup'])
})
