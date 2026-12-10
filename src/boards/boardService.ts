import type { LearningNotesDB } from '../core/db'
import { newRecordFields } from '../core/records'
import type { Board, BoardScene } from '../core/types'
import { t } from '../i18n/t'

/**
 * Reading and writing Excalidraw boards (table `boards`). UI code goes
 * through here. A board is soft-deleted like every other record.
 */

export const EMPTY_SCENE: BoardScene = { elements: [], appState: {}, files: {} }

const live = (b: Board) => b.deletedAt === null

export async function createBoard(
  db: LearningNotesDB,
  title?: string,
): Promise<Board> {
  const board: Board = {
    ...newRecordFields(),
    title: title?.trim() || t('boards.untitled'),
    scene: { ...EMPTY_SCENE, elements: [], appState: {}, files: {} },
  }
  await db.boards.add(board)
  return board
}

/** A live board, or undefined if it does not exist or was deleted. */
export async function getBoard(
  db: LearningNotesDB,
  id: string,
): Promise<Board | undefined> {
  const b = await db.boards.get(id)
  return b && live(b) ? b : undefined
}

/** Live boards, most recently edited first. */
export async function listBoards(db: LearningNotesDB): Promise<Board[]> {
  const all = await db.boards.orderBy('updatedAt').reverse().toArray()
  return all.filter(live)
}

export async function saveBoardScene(
  db: LearningNotesDB,
  id: string,
  scene: BoardScene,
): Promise<void> {
  await db.boards.update(id, { scene, updatedAt: Date.now() })
}

/** A blank name keeps the old one. */
export async function renameBoard(
  db: LearningNotesDB,
  id: string,
  title: string,
): Promise<void> {
  const clean = title.trim()
  if (!clean) return
  await db.boards.update(id, { title: clean, updatedAt: Date.now() })
}

export async function deleteBoard(
  db: LearningNotesDB,
  id: string,
): Promise<void> {
  const now = Date.now()
  await db.boards.update(id, { deletedAt: now, updatedAt: now })
}

/** Puts a deleted board back (the Undo of the Boards list). */
export async function restoreBoard(
  db: LearningNotesDB,
  id: string,
): Promise<void> {
  await db.boards.update(id, { deletedAt: null, updatedAt: Date.now() })
}
