import { afterEach, beforeEach, describe, expect, it } from 'vitest'
import { createBlock } from '../core/blockService'
import type { LearningNotesDB } from '../core/db'
import { createTestDb } from '../core/testing'
import type { JsonValue } from '../core/types'
import { getOrCreateDefaultWorkspace } from '../core/workspaceService'
import { NOTE_LINK, plainText } from '../editor/mapping'
import { createNotebook } from '../notebooks/notebookService'
import { createPage, deletePage, renamePage } from '../pages/pageService'
import { outgoingLinks, outlineOf } from './sidePanelData'

let db: LearningNotesDB
let nb: string

beforeEach(async () => {
  db = createTestDb()
  const ws = (await getOrCreateDefaultWorkspace(db)).id
  nb = (await createNotebook(db, ws, 'Cardiology')).id
})
afterEach(async () => {
  await db.delete()
})

const link = (pageId: string, label: string): JsonValue => ({
  type: NOTE_LINK,
  props: { pageId, blockId: '', label },
  content: [],
})
const linkBlock = (pageId: string, ...targets: [string, string][]) =>
  createBlock(db, {
    pageId,
    type: 'paragraph',
    content: { text: targets.map(([id, label]) => link(id, label)) },
  })

describe('outgoingLinks', () => {
  it('lists the pages this page links to, once each, with their current titles', async () => {
    const a = await createPage(db, nb, null, 'A')
    const b = await createPage(db, nb, null, 'Old name')
    const c = await createPage(db, nb, null, 'C')
    await linkBlock(a.id, [b.id, 'Old name'], [c.id, 'C'])
    await linkBlock(a.id, [b.id, 'Old name'])
    await renamePage(db, b.id, 'New name')
    const rows = await outgoingLinks(db, a.id)
    expect(rows.map((r) => [r.pageId, r.title]).sort()).toEqual(
      [
        [b.id, 'New name'],
        [c.id, 'C'],
      ].sort(),
    )
  })

  it('leaves out pages in the Trash, links to itself, and pages with no links', async () => {
    const a = await createPage(db, nb, null, 'A')
    const b = await createPage(db, nb, null, 'B')
    await linkBlock(a.id, [b.id, 'B'], [a.id, 'A'])
    await deletePage(db, b.id)
    expect(await outgoingLinks(db, a.id)).toEqual([])
    expect(await outgoingLinks(db, b.id)).toEqual([])
  })
})

describe('outlineOf', () => {
  it('lists the headings in reading order with their level, empty ones left out', async () => {
    const p = await createPage(db, nb, null, 'Heart')
    const h = (text: string, level: number) =>
      createBlock(db, {
        pageId: p.id,
        type: 'heading',
        content: { text: plainText(text), level },
      })
    const h1 = await h('Sounds', 1)
    await createBlock(db, {
      pageId: p.id,
      type: 'paragraph',
      content: { text: plainText('body') },
    })
    const h2 = await h('S2', 2)
    await h('', 2)
    expect(await outlineOf(db, p.id)).toEqual([
      { id: h1.id, text: 'Sounds', level: 1 },
      { id: h2.id, text: 'S2', level: 2 },
    ])
  })
})
