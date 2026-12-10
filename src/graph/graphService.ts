import type { LearningNotesDB } from '../core/db'
import { buildGraph, type Graph } from './graphData'

/** Every live page and the links between them, as the graph draws them. UI code reads through here. */
export async function loadGraph(db: LearningNotesDB): Promise<Graph> {
  const [pages, links] = await Promise.all([
    db.pages.toArray(),
    db.links.toArray(),
  ])
  return buildGraph(pages, links)
}
