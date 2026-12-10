import { boardHash, newBoardAndOpen } from '../boards/boardActions'
import { lazy } from 'react'
import { Network, PenLine, Shapes } from 'lucide-react'
import { GRAPH_HASH, openGraph } from '../graph/graphActions'
import { showTags, TAGS_PLUGIN_ID } from '../tagpane/tagPaneService'
import { isOn } from '../app/flags'
import { pluginRegistry, type PluginDefinition } from './registry'

/**
 * The built-in plugins. A later part adds a plugin by adding one definition
 * here (Backlinks, Outline, Graph view, Excalidraw...); the palette, rail, side
 * panel, status bar and sidebar all read the registry, so nothing else changes.
 */
export const BUILTIN_PLUGINS: readonly PluginDefinition[] = [
  {
    id: 'word-count',
    nameKey: 'plugins.wordCount.name',
    descriptionKey: 'plugins.wordCount.description',
    defaultOn: true,
    status: {
      id: 'word-count',
      component: lazy(() => import('./status/WordCountItem')),
    },
  },
  {
    id: 'backlinks',
    nameKey: 'plugins.backlinks.name',
    descriptionKey: 'plugins.backlinks.description',
    defaultOn: true,
    panel: {
      id: 'backlinks',
      titleKey: 'sidePanel.backlinks',
      component: lazy(() => import('./panels/BacklinksPanel')),
    },
    status: {
      id: 'backlinks',
      component: lazy(() => import('./status/BacklinksItem')),
    },
  },
  {
    id: 'outgoing-links',
    nameKey: 'plugins.outgoing.name',
    descriptionKey: 'plugins.outgoing.description',
    defaultOn: true,
    panel: {
      id: 'outgoing-links',
      titleKey: 'sidePanel.outgoing',
      component: lazy(() => import('./panels/OutgoingPanel')),
    },
  },
  {
    id: 'outline',
    nameKey: 'plugins.outline.name',
    descriptionKey: 'plugins.outline.description',
    defaultOn: true,
    panel: {
      id: 'outline',
      titleKey: 'sidePanel.outline',
      component: lazy(() => import('./panels/OutlinePanel')),
    },
  },
  {
    id: 'excalidraw',
    nameKey: 'plugins.excalidraw.name',
    descriptionKey: 'plugins.excalidraw.description',
    defaultOn: true,
    commands: [
      {
        id: 'excalidraw.new',
        nameKey: 'boards.new',
        run: () => void newBoardAndOpen(),
      },
    ],
    ribbon: {
      id: 'excalidraw.new',
      labelKey: 'boards.new',
      icon: Shapes,
      run: () => void newBoardAndOpen(),
    },
    sidebar: {
      id: 'boards',
      labelKey: 'boards.title',
      icon: PenLine,
      isActive: (route) => route.kind === 'board',
      run: () => void (location.hash = boardHash()),
    },
  },
  {
    id: 'graph',
    nameKey: 'plugins.graph.name',
    descriptionKey: 'plugins.graph.description',
    defaultOn: true,
    commands: [
      { id: 'graph.open', nameKey: 'graph.open', run: () => openGraph() },
    ],
    ribbon: {
      id: 'graph.open',
      labelKey: 'graph.open',
      icon: Network,
      run: () => openGraph(),
    },
    sidebar: {
      id: 'graph',
      labelKey: 'graph.title',
      icon: Network,
      isActive: (route) => route.kind === 'graph',
      run: () => void (location.hash = GRAPH_HASH),
    },
  },
  {
    id: TAGS_PLUGIN_ID,
    nameKey: 'plugins.tags.name',
    descriptionKey: 'plugins.tags.description',
    defaultOn: true,
    commands: [
      {
        id: 'tags.show',
        nameKey: 'tags.show',
        // Shows the side panel: only in the new shell (no dead command).
        when: () => isOn('foundation.shell'),
        run: () => showTags(),
      },
    ],
    panel: {
      id: TAGS_PLUGIN_ID,
      titleKey: 'sidePanel.tags',
      component: lazy(() => import('./panels/TagsPanel')),
    },
  },
]

let done = false
/** Registers the built-in plugins once (safe to call again). */
export function registerBuiltinPlugins(): void {
  if (done) return
  done = true
  for (const def of BUILTIN_PLUGINS) pluginRegistry.registerPlugin(def)
}
