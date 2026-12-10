import { listBlocks } from '../core/blockService'
import type { LearningNotesDB } from '../core/db'
import { outlineFromBlocks, type OutlineHeading } from '../app/panel/panelModel'
import { pagesByIds } from './linkService'

/** Data for the side panel's Outgoing links and Outline views. */

export interface OutgoingLink {
  pageId: string
  title: string
  notebookId: string
}

/**
 * The pages the page links to (from the links list, by `fromPageId`), once
 * each, under their current titles. Pages in the Trash and links to the page
 * itself are left out.
 */
export async function outgoingLinks(
  db: LearningNotesDB,
  pageId: string,
): Promise<OutgoingLink[]> {
  const rows = await db.links.where('fromPageId').equals(pageId).toArray()
  const ids = [
    ...new Set(rows.map((r) => r.toPageId).filter((id) => id !== pageId)),
  ]
  return (await pagesByIds(db, ids)).map((p) => ({
    pageId: p.pageId,
    title: p.title,
    notebookId: p.notebookId,
  }))
}

/**
 * The headings of a page in reading order, empty ones left out: the same list
 * as the pages panel's Outline (outlineFromBlocks), read from the page's blocks.
 */
export async function outlineOf(
  db: LearningNotesDB,
  pageId: string,
): Promise<OutlineHeading[]> {
  return outlineFromBlocks(await listBlocks(db, pageId))
}
