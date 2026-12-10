import { previousHash } from '../app/cameFrom'
import { parseHash } from '../app/router'

/** The page an address shows (a page or the reader), or null for any other screen. */
export function pageIdOfHash(hash: string | null): string | null {
  if (!hash) return null
  const route = parseHash(hash)
  if (route.kind === 'page') return route.id
  if (route.kind === 'read') return route.pageId
  return null
}

/** The page marked in the graph: the one the user came from, or null. */
export const pageCameFrom = (): string | null => pageIdOfHash(previousHash())
