import { routeToHash } from '../app/router'

/** The address of the graph view. */
export const GRAPH_HASH = routeToHash({ kind: 'graph' })

/** Opens the graph view. The plugin's command and ribbon item run this. */
export function openGraph(): void {
  location.hash = GRAPH_HASH
}
