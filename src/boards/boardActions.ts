import { routeToHash } from '../app/router'
import { db } from '../core/db'
import { createBoard } from './boardService'

/** The address of the boards list, or of one board. */
export const boardHash = (id?: string): string =>
  routeToHash(id ? { kind: 'board', id } : { kind: 'board' })

/**
 * Makes a board and opens it. The plugin's "New board" command and ribbon
 * item, and the button in the Boards list, all run this.
 */
export async function newBoardAndOpen(): Promise<void> {
  const board = await createBoard(db)
  location.hash = boardHash(board.id)
}
