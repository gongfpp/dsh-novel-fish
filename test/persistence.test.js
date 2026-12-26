import test from 'node:test'
import assert from 'node:assert/strict'
import { IDBFactory, IDBKeyRange } from 'fake-indexeddb'
import { IndexedDbStorage } from '../src/persistence.js'

test('IndexedDB stores metadata/settings separately from lazily-read passage records', async () => {
  const storage = new IndexedDbStorage(new IDBFactory(), IDBKeyRange)
  const book = { id: 'book-test', title: 'Test', format: 'txt', segmentCount: 2, progress: 0 }
  try {
    assert.deepEqual(await storage.load(), { books: [], settings: undefined })
    await storage.addBook(book, [{ text: 'A', chapterTitle: 'One', chapterIndex: 0 }, { text: 'B', chapterTitle: 'Two', chapterIndex: 1 }])
    await storage.saveSettings({ currentBookId: book.id })
    assert.deepEqual(await storage.load(), { books: [book], settings: { currentBookId: book.id } })
    assert.deepEqual(await storage.getSegment(book.id, 1), { text: 'B', chapterTitle: 'Two', chapterIndex: 1 })
    assert.equal(await storage.getSegment(book.id, 2), null)

    await storage.updateBook({ ...book, progress: 1 })
    assert.equal((await storage.load()).books[0].progress, 1)
    await storage.deleteBook(book.id)
    assert.equal(await storage.getSegment(book.id, 0), null)
    assert.equal(await storage.getSegment(book.id, 1), null)
    await assert.rejects(storage.updateBook({ ...book, progress: 2 }), /找不到这本书/u)
    assert.deepEqual(await storage.load(), { books: [], settings: { currentBookId: null } })
  } finally {
    storage.close()
  }
})

test('aborted IndexedDB reads report one rejection to the caller', async () => {
  const storage = new IndexedDbStorage(new IDBFactory(), IDBKeyRange)
  try {
    await storage.load()
    const transaction = storage.database.transaction.bind(storage.database)
    storage.database.transaction = (...args) => {
      const tx = transaction(...args)
      queueMicrotask(() => tx.abort())
      return tx
    }

    await assert.rejects(storage.load())
    await assert.rejects(storage.getSegment('book-test', 0))
    await assert.rejects(storage.getChapters('book-test'))
  } finally {
    storage.close()
  }
})

test('chapter directory picks the numerically first passage per chapter without loading prose', async () => {
  const storage = new IndexedDbStorage(new IDBFactory(), IDBKeyRange)
  const book = { id: 'book-chapters', title: 'Chapters', format: 'md', segmentCount: 12, progress: 0 }
  try {
    await storage.load()
    const segments = [
      { text: '甲', chapterTitle: ' 序章 ', chapterIndex: 0 },
      { text: '乙', chapterTitle: '序章', chapterIndex: 0 },
      { text: '丙', chapterTitle: '', chapterIndex: 1 },
    ]
    for (let index = 3; index <= 10; index += 1) segments.push({ text: `第${index}段`, chapterTitle: '长章', chapterIndex: 1 })
    segments.push({ text: '尾声', chapterTitle: '尾声', chapterIndex: 2 })
    await storage.addBook(book, segments)
    assert.deepEqual(await storage.getChapters(book.id), [
      { chapterIndex: 0, index: 0, title: '序章' },
      { chapterIndex: 1, index: 2, title: '长章' },
      { chapterIndex: 2, index: 11, title: '尾声' },
    ], 'index 2 reads after index 10 in primary-key order but is the chapter start; empty title at the start does not hide the chapter title')
    assert.deepEqual(await storage.getChapters('missing'), [])
  } finally {
    storage.close()
  }
})
