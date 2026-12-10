import { describe, expect, it } from 'vitest'
import { pageIdOfHash } from './graphCurrent'

describe('pageIdOfHash', () => {
  it('names the page of a page or reader address', () => {
    expect(pageIdOfHash('#/page/abc')).toBe('abc')
    expect(pageIdOfHash('#/read/book1')).toBe('book1')
  })
  it('is null for other screens and for no address', () => {
    expect(pageIdOfHash('#/graph')).toBeNull()
    expect(pageIdOfHash('#/')).toBeNull()
    expect(pageIdOfHash(null)).toBeNull()
  })
})
