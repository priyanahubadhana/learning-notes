import { describe, expect, it } from 'vitest'
import { countTags } from './tagCounts'

const tag = (id: string, name: string, parentId: string | null = null) => ({
  id,
  name,
  parentId,
  deletedAt: null as number | null,
})
const page = (
  id: string,
  tagIds: string[],
  deletedAt: number | null = null,
) => ({
  id,
  tagIds,
  deletedAt,
})

describe('countTags', () => {
  it('counts pages per tag, most used first, ties by name', () => {
    const rows = countTags(
      [tag('a', 'beta'), tag('b', 'alpha'), tag('c', 'gamma')],
      [page('p1', ['a', 'b']), page('p2', ['a']), page('p3', ['c', 'a'])],
      [],
    )
    expect(rows.map((r) => [r.name, r.count])).toEqual([
      ['beta', 3],
      ['alpha', 1],
      ['gamma', 1],
    ])
  })

  it('leaves out pages in the Trash and deleted tags; keeps unused tags out', () => {
    const rows = countTags(
      [
        tag('a', 'one'),
        { ...tag('b', 'gone'), deletedAt: 5 },
        tag('c', 'unused'),
      ],
      [page('p1', ['a', 'b']), page('p2', ['a'], 9)],
      [],
    )
    expect(rows).toEqual([{ tagId: 'a', name: 'one', count: 1 }])
  })

  it('counts a page once when its tag is also written in a block, and counts block-only tags', () => {
    const rows = countTags(
      [tag('a', 'one'), tag('b', 'two')],
      [page('p1', ['a']), page('p2', [])],
      [
        { pageId: 'p1', tagId: 'a' },
        { pageId: 'p1', tagId: 'a' },
        { pageId: 'p2', tagId: 'b' },
        { pageId: 'trashed', tagId: 'b' },
      ],
    )
    expect(rows.map((r) => [r.name, r.count])).toEqual([
      ['one', 1],
      ['two', 1],
    ])
  })

  it('shows nested tags by their full name', () => {
    const rows = countTags(
      [tag('a', 'medicine'), tag('b', 'cardio', 'a')],
      [page('p1', ['b'])],
      [],
    )
    expect(rows[0].name).toBe('medicine/cardio')
  })
})
