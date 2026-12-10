import type { Graph } from './graphData.ts'

/** A dot's place, both numbers 0 to 1 (the canvas scales them). */
export interface Point {
  x: number
  y: number
}

export const LAYOUT_ITERATIONS = 200
const SEED = 20260101

/** Small seeded random numbers (mulberry32): same seed, same layout. */
function random(seed: number): () => number {
  let a = seed >>> 0
  return () => {
    a = (a + 0x6d2b79f5) >>> 0
    let t = a
    t = Math.imul(t ^ (t >>> 15), t | 1)
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61)
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296
  }
}

/**
 * A small force layout: every dot pushes the others away, every line pulls its
 * two dots together, a weak pull to the middle keeps loose dots in view. A
 * fixed number of steps from a seeded start, so the result is always the same.
 */
export function layoutGraph(
  graph: Graph,
  iterations = LAYOUT_ITERATIONS,
): Map<string, Point> {
  const n = graph.nodes.length
  const out = new Map<string, Point>()
  if (n === 0) return out
  if (n === 1) {
    out.set(graph.nodes[0].id, { x: 0.5, y: 0.5 })
    return out
  }
  const rnd = random(SEED)
  const x = new Float64Array(n)
  const y = new Float64Array(n)
  const index = new Map<string, number>()
  graph.nodes.forEach((node, i) => {
    index.set(node.id, i)
    // Start on a spiral with a little noise, so no two dots share a spot.
    const angle = i * 2.399963 + rnd() * 0.1
    const radius = Math.sqrt((i + 0.5) / n)
    x[i] = Math.cos(angle) * radius
    y[i] = Math.sin(angle) * radius
  })
  const ends = graph.edges.map((e) => [index.get(e.from)!, index.get(e.to)!])
  const k = Math.sqrt(4 / n) // the wanted distance between two dots
  const dx = new Float64Array(n)
  const dy = new Float64Array(n)
  for (let step = 0; step < iterations; step++) {
    const heat = 0.1 * (1 - step / iterations) + 0.002
    dx.fill(0)
    dy.fill(0)
    for (let i = 0; i < n; i++) {
      for (let j = i + 1; j < n; j++) {
        let ex = x[i] - x[j]
        let ey = y[i] - y[j]
        let d2 = ex * ex + ey * ey
        if (d2 < 1e-9) {
          ex = rnd() - 0.5
          ey = rnd() - 0.5
          d2 = ex * ex + ey * ey + 1e-9
        }
        const push = (k * k) / d2
        dx[i] += ex * push
        dy[i] += ey * push
        dx[j] -= ex * push
        dy[j] -= ey * push
      }
    }
    for (const [a, b] of ends) {
      const ex = x[a] - x[b]
      const ey = y[a] - y[b]
      const d = Math.sqrt(ex * ex + ey * ey)
      const pull = d / k
      dx[a] -= ex * pull
      dy[a] -= ey * pull
      dx[b] += ex * pull
      dy[b] += ey * pull
    }
    for (let i = 0; i < n; i++) {
      dx[i] -= x[i] * 0.5
      dy[i] -= y[i] * 0.5
      const len = Math.sqrt(dx[i] * dx[i] + dy[i] * dy[i])
      if (len > 0) {
        const move = Math.min(len, heat) / len
        x[i] += dx[i] * move
        y[i] += dy[i] * move
      }
    }
  }
  let minX = Infinity
  let maxX = -Infinity
  let minY = Infinity
  let maxY = -Infinity
  for (let i = 0; i < n; i++) {
    minX = Math.min(minX, x[i])
    maxX = Math.max(maxX, x[i])
    minY = Math.min(minY, y[i])
    maxY = Math.max(maxY, y[i])
  }
  const span = Math.max(maxX - minX, maxY - minY, 1e-6)
  graph.nodes.forEach((node, i) => {
    out.set(node.id, {
      x: 0.5 + (x[i] - (minX + maxX) / 2) / span,
      y: 0.5 + (y[i] - (minY + maxY) / 2) / span,
    })
  })
  return out
}
