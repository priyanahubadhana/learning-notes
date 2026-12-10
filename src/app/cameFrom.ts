/**
 * Which address the user was on just before this one. The Graph view marks
 * the page you came from, so it asks here. Kept in memory for the tab's
 * life: after a reload nothing is known and the answer is null.
 */
let current: string | null = null
let previous: string | null = null

/** Records the address now showing. The same address twice changes nothing. */
export function noteHash(hash: string): void {
  if (hash === current) return
  previous = current
  current = hash
}

/** The address shown before the current one, or null if there was none. */
export function previousHash(): string | null {
  return previous
}

/** Follows the address bar; call once at start-up. */
export function startCameFrom(): void {
  noteHash(location.hash)
  const follow = () => noteHash(location.hash)
  window.addEventListener('hashchange', follow)
  window.addEventListener('popstate', follow)
}

/** For tests: forget everything. */
export function resetCameFrom(): void {
  current = null
  previous = null
}
