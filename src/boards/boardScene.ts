import type { BoardScene } from '../core/types'

/**
 * What is kept of an Excalidraw scene: the elements, a few view settings
 * (never collaborators or open menus) and the pasted images.
 */

interface ElementLike {
  id: string
  version?: number
  versionNonce?: number
}

/**
 * Changes whenever an element is added, moved, edited or deleted, and, when
 * `appState` is given, when the background, the grid or the zoom changes
 * (scrolling alone does not count: it would save on every pan).
 */
export function sceneSignature(
  elements: readonly unknown[],
  appState?: Record<string, unknown>,
): string {
  const els = (elements as readonly ElementLike[])
    .map((e) => `${e.id}:${e.version ?? 0}:${e.versionNonce ?? 0}`)
    .join('|')
  if (!appState) return els
  const zoom = (appState.zoom as { value?: number } | undefined)?.value
  return `${els}#${String(appState.viewBackgroundColor)}:${String(appState.gridSize)}:${String(zoom)}`
}

/** The view settings worth keeping. */
export function essentialAppState(
  appState: Record<string, unknown>,
): Record<string, unknown> {
  const keep: Record<string, unknown> = {}
  for (const key of [
    'viewBackgroundColor',
    'gridSize',
    'scrollX',
    'scrollY',
    'zoom',
  ]) {
    if (appState[key] !== undefined) keep[key] = appState[key]
  }
  return keep
}

export function sceneFromExcalidraw(
  elements: readonly unknown[],
  appState: unknown,
  files: unknown,
): BoardScene {
  return {
    elements: JSON.parse(JSON.stringify(elements)) as unknown[],
    appState: essentialAppState(appState as Record<string, unknown>),
    files: JSON.parse(JSON.stringify(files ?? {})) as Record<string, unknown>,
  }
}
