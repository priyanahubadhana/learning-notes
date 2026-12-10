import { describe, expect, it } from 'vitest'
import { filterCommands } from './commandFilter'

const items = [
  { id: 'a', name: 'Open settings' },
  { id: 'b', name: 'Switch theme' },
  { id: 'c', name: 'Toggle side panel' },
]
const ids = (q: string) => filterCommands(items, q).map((i) => i.id)

describe('filterCommands', () => {
  it('shows everything, in order, for an empty or blank query', () => {
    expect(ids('')).toEqual(['a', 'b', 'c'])
    expect(ids('   ')).toEqual(['a', 'b', 'c'])
  })
  it('ignores case', () => {
    expect(ids('SWITCH')).toEqual(['b'])
  })
  it('matches words in any order', () => {
    expect(ids('settings open')).toEqual(['a'])
    expect(ids('panel side')).toEqual(['c'])
  })
  it('needs every word to match, as part of a word', () => {
    expect(ids('open theme')).toEqual([])
    expect(ids('sw th')).toEqual(['b'])
  })
  it('returns nothing when nothing matches', () => {
    expect(ids('zzz')).toEqual([])
  })
})
