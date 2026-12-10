import { describe, expect, it } from 'vitest'
import { hitTest, moveFocus, project } from './graphNav'

const pos = new Map([
  ['a', { x: 0, y: 0 }],
  ['b', { x: 1, y: 0 }],
  ['c', { x: 0, y: 1 }],
  ['d', { x: 1, y: 1 }],
])

describe('hitTest', () => {
  it('finds the dot under a click, with a 22 px reach so a finger can hit it', () => {
    const at = project({ x: 1, y: 0 }, 400, 300)
    expect(hitTest(pos, 400, 300, at.x + 15, at.y - 10)).toBe('b')
    expect(hitTest(pos, 400, 300, at.x + 40, at.y)).toBeNull()
  })

  it('picks the nearest of two dots that are both in reach', () => {
    const close = new Map([
      ['a', { x: 0.5, y: 0.5 }],
      ['b', { x: 0.5, y: 0.5 + 10 / 220 }],
    ])
    const a = project(close.get('a')!, 300, 300)
    expect(hitTest(close, 300, 300, a.x, a.y + 8)).toBe('b')
  })
})

describe('moveFocus', () => {
  const ids = ['a', 'b', 'c', 'd']
  it('Tab and Shift+Tab walk the list and let focus leave at the ends', () => {
    expect(moveFocus(pos, ids, 'a', 'next')).toBe('b')
    expect(moveFocus(pos, ids, 'd', 'next')).toBeNull()
    expect(moveFocus(pos, ids, 'b', 'prev')).toBe('a')
    expect(moveFocus(pos, ids, 'a', 'prev')).toBeNull()
  })

  it('arrows jump to the nearest dot in that direction and stay put at an edge', () => {
    expect(moveFocus(pos, ids, 'a', 'right')).toBe('b')
    expect(moveFocus(pos, ids, 'a', 'down')).toBe('c')
    expect(moveFocus(pos, ids, 'd', 'left')).toBe('c')
    expect(moveFocus(pos, ids, 'd', 'up')).toBe('b')
    expect(moveFocus(pos, ids, 'a', 'left')).toBe('a')
  })
})
