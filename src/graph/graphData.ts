/** What the graph needs to know about a page. */
export interface GraphPage {
  id: string
  title: string
  /** Set while the page is in the Trash. */
  deletedAt: number | null
}

export interface GraphLink {
  fromPageId: string
  toPageId: string
}

export interface GraphNode {
  id: string
  title: string
}

/** One line between two pages. `from` sorts before `to`: a line has no direction. */
export interface GraphEdge {
  from: string
  to: string
}

export interface Graph {
  nodes: GraphNode[]
  edges: GraphEdge[]
}

/**
 * Pages become dots and note links become lines. Trashed pages, links to or
 * from pages that are not there, self-links and repeated links are left out.
 */
export function buildGraph(
  pages: readonly GraphPage[],
  links: readonly GraphLink[],
): Graph {
  const nodes = pages
    .filter((p) => p.deletedAt === null)
    .map((p) => ({ id: p.id, title: p.title }))
  const known = new Set(nodes.map((n) => n.id))
  const seen = new Set<string>()
  const edges: GraphEdge[] = []
  for (const l of links) {
    if (l.fromPageId === l.toPageId) continue
    if (!known.has(l.fromPageId) || !known.has(l.toPageId)) continue
    const [from, to] =
      l.fromPageId < l.toPageId
        ? [l.fromPageId, l.toPageId]
        : [l.toPageId, l.fromPageId]
    const key = `${from}\u0000${to}`
    if (seen.has(key)) continue
    seen.add(key)
    edges.push({ from, to })
  }
  return { nodes, edges }
}
