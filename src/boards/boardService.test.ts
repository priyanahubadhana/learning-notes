import { afterEach, beforeEach, describe, expect, it } from 'vitest'
import type { LearningNotesDB } from '../core/db'
import { createTestDb } from '../core/testing'
import {
  createBoard,
  deleteBoard,
  getBoard,
  listBoards,
  renameBoard,
  saveBoardScene,
} from './boardService'

let db: LearningNotesDB

beforeEach(() => {
  db = createTestDb()
})
afterEach(async () => {
  await db.delete()
})

const rect = { id: 'r1', type: 'rectangle' }

describe('board service', () => {
  it('creates an empty board with a default title', async () => {
    const b = await createBoard(db)
    expect(b.title).toBe('Untitled board')
    expect(b.scene).toEqual({ elements: [], appState: {}, files: {} })
    expect(await getBoard(db, b.id)).toEqual(b)
  })

  it('saves the scene and bumps updatedAt', async () => {
    const b = await createBoard(db)
    await saveBoardScene(db, b.id, {
      elements: [rect],
      appState: { viewBackgroundColor: '#fff' },
      files: {},
    })
    const again = await getBoard(db, b.id)
    expect(again?.scene.elements).toEqual([rect])
    expect(again?.updatedAt).toBeGreaterThanOrEqual(b.updatedAt)
  })

  it('lists live boards, newest edit first', async () => {
    const a = await createBoard(db, 'A')
    const b = await createBoard(db, 'B')
    await db.boards.update(a.id, { updatedAt: b.updatedAt + 10 })
    expect((await listBoards(db)).map((x) => x.id)).toEqual([a.id, b.id])
  })

  it('renames a board; a blank title keeps the old one', async () => {
    const b = await createBoard(db, 'Old')
    await renameBoard(db, b.id, '  New name ')
    expect((await getBoard(db, b.id))?.title).toBe('New name')
    await renameBoard(db, b.id, '   ')
    expect((await getBoard(db, b.id))?.title).toBe('New name')
  })

  it('a deleted board leaves the list and cannot be opened', async () => {
    const b = await createBoard(db)
    await deleteBoard(db, b.id)
    expect(await listBoards(db)).toEqual([])
    expect(await getBoard(db, b.id)).toBeUndefined()
    expect((await db.boards.get(b.id))?.deletedAt).not.toBeNull()
  })
})
