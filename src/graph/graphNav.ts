import type { Point } from './graphLayout.ts'

/** Space kept free round the drawing (px). */
export const PAD = 56
/** How far from a dot a click or tap still counts (px): a 44 px target. */
export const HIT_RADIUS = 22

/** Unit position to canvas pixels. */
export function project(p: Point, width: number, height: number): Point {
  return {
    x: PAD + p.x * Math.max(0, width - 2 * PAD),
    y: PAD + p.y * Math.max(0, height - 2 * PAD),
  }
}

/** The dot nearest to a pixel, if it is within reach. */
export function hitTest(
  positions: ReadonlyMap<string, Point>,
  width: number,
  height: number,
  px: number,
  py: number,
): string | null {
  let best: string | null = null
  let bestD = HIT_RADIUS
  for (const [id, p] of positions) {
    const s = project(p, width, height)
    const d = Math.hypot(s.x - px, s.y - py)
    if (d <= bestD) {
      best = id
      bestD = d
    }
  }
  return best
}

export type FocusMove = 'next' | 'prev' | 'left' | 'right' | 'up' | 'down'

/**
 * Where keyboard focus goes. Tab / Shift+Tab walk `order` and return null at
 * its ends (focus then leaves the canvas). Arrows pick the nearest dot in that
 * direction, or stay where they are.
 */
export function moveFocus(
  positions: ReadonlyMap<string, Point>,
  order: readonly string[],
  from: string,
  move: FocusMove,
): string | null {
  if (move === 'next' || move === 'prev') {
    const i = order.indexOf(from) + (move === 'next' ? 1 : -1)
    return i >= 0 && i < order.length ? order[i] : null
  }
  const here = positions.get(from)
  if (!here) return from
  let best = from
  let bestScore = Infinity
  for (const [id, p] of positions) {
    if (id === from) continue
    const dx = p.x - here.x
    const dy = p.y - here.y
    const along =
      move === 'right' ? dx : move === 'left' ? -dx : move === 'down' ? dy : -dy
    if (along <= 1e-9) continue
    const across = move === 'left' || move === 'right' ? dy : dx
    // Straight ahead beats far off to the side.
    const score = along + Math.abs(across) * 2
    if (score < bestScore) {
      best = id
      bestScore = score
    }
  }
  return best
}
