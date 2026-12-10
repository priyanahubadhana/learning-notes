import { beforeEach, describe, expect, it } from 'vitest'
import { noteHash, previousHash, resetCameFrom } from './cameFrom'

describe('cameFrom', () => {
  beforeEach(resetCameFrom)

  it('knows nothing on the first address', () => {
    noteHash('#/graph')
    expect(previousHash()).toBeNull()
  })

  it('returns the address before the current one', () => {
    noteHash('#/page/a')
    noteHash('#/graph')
    expect(previousHash()).toBe('#/page/a')
  })

  it('ignores the same address twice (hashchange and popstate both fire)', () => {
    noteHash('#/page/a')
    noteHash('#/graph')
    noteHash('#/graph')
    expect(previousHash()).toBe('#/page/a')
  })
})
