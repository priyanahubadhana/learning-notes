import { joinTagPath } from '../tags/tagNames'

/** One line of the Tags panel: a tag and how many pages carry it. */
export interface TagCount {
  tagId: string
  /** Full name, e.g. "medicine/cardio". */
  name: string
  count: number
}

interface TagLike {
  id: string
  name: string
  parentId: string | null
  deletedAt: number | null
}
interface PageLike {
  id: string
  tagIds?: string[]
  deletedAt: number | null
}
interface BlockTagLike {
  pageId: string
  tagId: string
}

/**
 * Pages per tag, most used first (ties by name). A page counts once per tag,
 * whether the tag is on the page or typed with "#" in a block. Pages in the
 * Trash, deleted tags and tags no page carries are left out.
 */
export function countTags(
  tags: readonly TagLike[],
  pages: readonly PageLike[],
  blockTags: readonly BlockTagLike[],
): TagCount[] {
  const liveTags = new Map(
    tags.filter((t) => t.deletedAt === null).map((t) => [t.id, t]),
  )
  const livePages = new Set(
    pages.filter((p) => p.deletedAt === null).map((p) => p.id),
  )
  const carriers = new Map<string, Set<string>>()
  const add = (tagId: string, pageId: string) => {
    if (!liveTags.has(tagId) || !livePages.has(pageId)) return
    const set = carriers.get(tagId) ?? new Set<string>()
    set.add(pageId)
    carriers.set(tagId, set)
  }
  for (const p of pages) for (const id of p.tagIds ?? []) add(id, p.id)
  for (const b of blockTags) add(b.tagId, b.pageId)

  const nameOf = (id: string): string => {
    const names: string[] = []
    const seen = new Set<string>()
    let tag = liveTags.get(id)
    while (tag && !seen.has(tag.id)) {
      seen.add(tag.id)
      names.unshift(tag.name)
      tag = tag.parentId ? liveTags.get(tag.parentId) : undefined
    }
    return joinTagPath(names)
  }

  return [...carriers]
    .map(([tagId, set]) => ({ tagId, name: nameOf(tagId), count: set.size }))
    .sort((a, b) => b.count - a.count || a.name.localeCompare(b.name))
}
