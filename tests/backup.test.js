import assert from 'node:assert/strict'
import test from 'node:test'
import { BACKUP_FORMAT, validateBackup } from '../src/backup.js'
import { DEFAULT_SETTINGS } from '../src/settings-data.js'

const invalidBackup = /备份格式无效或版本不受支持/

function backup() {
  return {
    format: BACKUP_FORMAT,
    version: 1,
    books: [{
      book: { id: 'book-1', title: '小说', format: 'md', segmentCount: 1, progress: 1, importedAt: 42 },
      segments: [{ text: ' 第一段\n第二行 ', chapterTitle: '第一章', chapterIndex: 0 }],
    }],
    settings: { ...DEFAULT_SETTINGS, currentBookId: 'book-1' },
  }
}

test('empty-library backups and intentionally empty target lists are valid', () => {
  const value = { ...backup(), books: [], settings: { ...DEFAULT_SETTINGS, targetTypes: [], enabled: false } }
  assert.deepEqual(validateBackup(value), value)
})

test('backups from before wheelPaging default it to off and reject non-boolean values', () => {
  const legacy = backup()
  delete legacy.settings.wheelPaging
  assert.equal(validateBackup(legacy).settings.wheelPaging, false)
  const enabled = backup()
  enabled.settings.wheelPaging = true
  assert.equal(validateBackup(enabled).settings.wheelPaging, true)
  for (const invalid of ['true', 1, null, {}]) {
    const value = backup()
    value.settings.wheelPaging = invalid
    assert.throws(() => validateBackup(value), invalidBackup)
  }
})

test('backup validation retains complete books and prose while deduplicating reading targets', () => {
  const value = backup()
  value.settings.targetTypes = ['command', 'reasoning', 'command']
  const result = validateBackup(value)
  assert.deepEqual(result.books, backup().books)
  assert.deepEqual(result.settings.targetTypes, ['command', 'reasoning'])
  assert.deepEqual(value.settings.targetTypes, ['command', 'reasoning', 'command'])
})

test('backup validation rejects duplicate book IDs and selections outside the imported library', () => {
  const value = backup()
  const duplicate = structuredClone(value.books[0])
  duplicate.book.title = '同一编号的另一本书'
  assert.throws(() => validateBackup({ ...value, books: [...value.books, duplicate] }), invalidBackup)
  assert.throws(() => validateBackup({ ...value, settings: { ...value.settings, currentBookId: 'missing' } }), invalidBackup)
})

test('backup validation rejects invalid segment metadata, counts and progress', () => {
  for (const [label, mutate] of [
    ['empty text', entry => { entry.segments[0].text = ' \n ' }],
    ['non-string text', entry => { entry.segments[0].text = 42 }],
    ['non-string chapter title', entry => { entry.segments[0].chapterTitle = [] }],
    ['negative chapter index', entry => { entry.segments[0].chapterIndex = -1 }],
    ['wrong segment count', entry => { entry.book.segmentCount = 2 }],
    ['fractional progress', entry => { entry.book.progress = 0.5 }],
    ['progress past end', entry => { entry.book.progress = 2 }],
  ]) {
    const value = backup()
    mutate(value.books[0])
    assert.throws(() => validateBackup(value), invalidBackup, label)
  }
})

test('backup validation enforces ID and title boundaries without truncation', () => {
  const value = backup()
  const { book } = value.books[0]
  book.id = 'i'.repeat(512)
  book.title = '书'.repeat(4096)
  value.settings.currentBookId = book.id
  value.settings.mainTitle = '字'.repeat(4096)
  assert.deepEqual(validateBackup(value), value)

  for (const [field, invalid] of [['id', 'i'.repeat(513)], ['title', '书'.repeat(4097)]]) {
    const oversized = structuredClone(value)
    oversized.books[0].book[field] = invalid
    if (field === 'id') oversized.settings.currentBookId = invalid
    assert.throws(() => validateBackup(oversized), invalidBackup, field)
  }
  value.settings.mainTitle += '字'
  assert.throws(() => validateBackup(value), invalidBackup)
})

test('backup validation rejects unknown versions, non-array libraries and oversized book lists', () => {
  for (const patch of [{ version: '1' }, { version: 2 }, { books: {} }, { books: Array(2001).fill(null) }]) {
    assert.throws(() => validateBackup({ ...backup(), ...patch }), invalidBackup)
  }
  assert.throws(() => validateBackup(null), invalidBackup)
})
