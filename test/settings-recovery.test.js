import assert from 'node:assert/strict'
import test from 'node:test'
import { IDBFactory, IDBKeyRange } from 'fake-indexeddb'
import { IndexedDbStorage } from '../src/persistence.js'
import { DEFAULT_SETTINGS, normalizeSettings, settingsPatch } from '../src/settings-data.js'
import { NovelStore } from '../src/store.js'

test('missing settings use defaults and an explicit empty target selection stays empty', () => {
  assert.deepEqual(normalizeSettings(), DEFAULT_SETTINGS)
  assert.deepEqual(normalizeSettings({ targetTypes: [] }).targetTypes, [])
})

test('obsolete bindings and invalid values do not restore stale reading targets', () => {
  const stored = {
    targets: [{ sessionId: 'old' }], targetKey: 'old-step', targetType: 'reasoning',
    targetTypes: ['command', 'invalid', 'command'], currentBookId: 'removed',
    enabled: 'false', mainTitle: 42, extraTitle: '本机标题', continueOnReopen: false,
    marker: 'keep',
  }
  const patch = settingsPatch(stored)
  assert.deepEqual(patch, {
    targetTypes: ['command'], currentBookId: 'removed', enabled: 'false',
    mainTitle: 42, extraTitle: '本机标题', continueOnReopen: false, marker: 'keep',
  })
  assert.deepEqual(normalizeSettings(patch, [{ id: 'other' }]), {
    ...DEFAULT_SETTINGS, targetTypes: ['command'], extraTitle: '本机标题', continueOnReopen: false,
  })
  assert.equal(normalizeSettings({ currentBookId: 'other' }, [{ id: 'other' }]).currentBookId, 'other')
})

test('a null IndexedDB settings value recovers without hiding existing books', async (t) => {
  const indexedDb = new IDBFactory()
  const storage = new IndexedDbStorage(indexedDb, IDBKeyRange)
  t.after(() => storage.close())
  const book = { id: 'book', title: '已导入', format: 'txt', progress: 0, segmentCount: 1 }
  await storage.addBook(book, [{ text: '原有正文' }])
  await new Promise((resolve, reject) => {
    const tx = storage.database.transaction('settings', 'readwrite')
    tx.oncomplete = resolve
    tx.onabort = () => reject(tx.error)
    tx.objectStore('settings').put({ key: 'settings', value: null })
  })
  storage.close()

  const store = new NovelStore(storage)
  t.after(() => store.dispose())
  await store.ready
  assert.equal(store.getSnapshot().error, null)
  assert.deepEqual(store.getSnapshot().books, [book])
  assert.deepEqual(store.getSettingsSnapshot(), DEFAULT_SETTINGS)
  await store.selectBook(book.id)
  assert.equal((await store.claimPassage('after-reopen')).passage.text, '原有正文')
})
