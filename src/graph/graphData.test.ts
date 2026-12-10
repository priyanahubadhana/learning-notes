import { describe, expect, it } from 'vitest'
import { buildGraph } from './graphData'

const page = (id: string, deletedAt: number | null = null) => ({
  id,
  title: `Page ${id}`,
  deletedAt,
})
const link = (fromPageId: string, toPageId: string) => ({
  fromPageId,
  toPageId,
})

describe('buildGraph', () => {
  it('makes one node per page and one edge per linked pair', () => {
    const g = buildGraph([page('a'), page('b'), page('c')], [link('a', 'b')])
    expect(g.nodes.map((n) => n.id)).toEqual(['a', 'b', 'c'])
    expect(g.nodes[0].title).toBe('Page a')
    expect(g.edges).toEqual([{ from: 'a', to: 'b' }])
  })

  it('leaves out trashed pages and every line that touches them', () => {
    const g = buildGraph(
      [page('a'), page('b', 1700000000000), page('c')],
      [link('a', 'b'), link('b', 'c'), link('a', 'c')],
    )
    expect(g.nodes.map((n) => n.id)).toEqual(['a', 'c'])
    expect(g.edges).toEqual([{ from: 'a', to: 'c' }])
  })

  it('drops self-links and collapses repeated and reversed links', () => {
    const g = buildGraph(
      [page('a'), page('b')],
      [link('a', 'a'), link('a', 'b'), link('a', 'b'), link('b', 'a')],
    )
    expect(g.edges).toEqual([{ from: 'a', to: 'b' }])
  })

  it('ignores links to pages that do not exist', () => {
    const g = buildGraph([page('a')], [link('a', 'gone'), link('gone', 'a')])
    expect(g.edges).toEqual([])
  })
})
