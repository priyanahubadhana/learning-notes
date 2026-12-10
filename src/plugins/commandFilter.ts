/**
 * The command palette's filter: every typed word must appear somewhere in the
 * command's name, in any order, ignoring case. A blank query keeps all.
 */
export function filterCommands<T extends { name: string }>(
  items: readonly T[],
  query: string,
): T[] {
  const words = query.toLowerCase().split(/\s+/).filter(Boolean)
  if (words.length === 0) return [...items]
  return items.filter((i) => {
    const name = i.name.toLowerCase()
    return words.every((w) => name.includes(w))
  })
}
