import { describe, expect, it } from 'vitest'
import { buildGraph } from './graphData'
import { layoutGraph } from './graphLayout'

const pages = (n: number) =>
  Array.from({ length: n }, (_, i) => ({
    id: `p${i}`,
    title: `P${i}`,
    deletedAt: null,
  }))

describe('layoutGraph', () => {
  it('gives every node a finite position inside the unit box and is repeatable', () => {
    const g = buildGraph(pages(20), [
      { fromPageId: 'p0', toPageId: 'p1' },
      { fromPageId: 'p1', toPageId: 'p2' },
    ])
    const a = layoutGraph(g)
    const b = layoutGraph(g)
    expect(a).toEqual(b)
    expect(a.size).toBe(20)
    for (const { x, y } of a.values()) {
      expect(x).toBeGreaterThanOrEqual(0)
      expect(x).toBeLessThanOrEqual(1)
      expect(y).toBeGreaterThanOrEqual(0)
      expect(y).toBeLessThanOrEqual(1)
    }
  })

  it('pulls linked pages closer than unlinked ones', () => {
    const g = buildGraph(pages(6), [{ fromPageId: 'p0', toPageId: 'p1' }])
    const pos = layoutGraph(g)
    const d = (a: string, b: string) =>
      Math.hypot(pos.get(a)!.x - pos.get(b)!.x, pos.get(a)!.y - pos.get(b)!.y)
    expect(d('p0', 'p1')).toBeLessThan(d('p0', 'p4'))
  })

  it('keeps dots apart (no two on the same spot)', () => {
    const pos = layoutGraph(buildGraph(pages(50), []))
    const pts = [...pos.values()]
    for (let i = 0; i < pts.length; i++)
      for (let j = i + 1; j < pts.length; j++)
        expect(
          Math.hypot(pts[i].x - pts[j].x, pts[i].y - pts[j].y),
        ).toBeGreaterThan(0.001)
  })

  it('handles an empty graph and a single page', () => {
    expect(layoutGraph({ nodes: [], edges: [] }).size).toBe(0)
    const one = layoutGraph(buildGraph(pages(1), []))
    expect(one.get('p0')).toEqual({ x: 0.5, y: 0.5 })
  })

  it('lays out 300 pages with 600 links in under 1 second', () => {
    const links = Array.from({ length: 600 }, (_, i) => ({
      fromPageId: `p${i % 300}`,
      toPageId: `p${i < 300 ? (i * 7 + 13) % 300 : (i * 11 + 29) % 300}`,
    }))
    const g = buildGraph(pages(300), links)
    const t0 = performance.now()
    const pos = layoutGraph(g)
    const ms = performance.now() - t0
    console.log(
      `layout 300 nodes / ${g.edges.length} edges: ${ms.toFixed(0)} ms`,
    )
    expect(pos.size).toBe(300)
    expect(ms).toBeLessThan(1000)
  })
})
