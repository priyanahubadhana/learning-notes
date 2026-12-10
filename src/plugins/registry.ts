import type { ComponentType } from 'react'
import type { LucideIcon } from 'lucide-react'
import type { MessageKey } from '../i18n/t'
import type { Route } from '../app/router'
import { readPref, writePref, type PrefStorage } from '../app/uiPrefs'

/**
 * Plugin registry: the one place the palette, the ribbon and the side panel
 * ask "what do the plugins that are on offer?". A built-in plugin is one
 * definition (see builtins.ts); a plugin that is off offers nothing.
 * The switches are remembered on this device under one preference key.
 */

export interface PluginCommand {
  /** Stable id, e.g. 'backlinks.open'. */
  id: string
  nameKey: MessageKey
  /** Optional shortcut, e.g. 'Mod+Shift+B' (shown in the palette). */
  key?: string
  /** Optional: the command is offered only while this is true (no dead commands). */
  when?: () => boolean
  run: () => void
}

export interface PluginRibbonItem {
  id: string
  labelKey: MessageKey
  /** Icon drawn in the rail (a lucide-react icon). */
  icon?: LucideIcon
  run: () => void
}

export interface PluginSidebarItem {
  id: string
  labelKey: MessageKey
  /** Icon drawn before the label (a lucide-react icon). */
  icon: LucideIcon
  /** True while the screen this row opens is shown (highlights the row). */
  isActive: (route: { kind: Route['kind'] }) => boolean
  run: () => void
}

export interface PluginPanelView {
  id: string
  titleKey: MessageKey
  /** A React component; may be `lazy(...)` so it loads only when shown. */
  component: ComponentType
}

export interface PluginStatusItem {
  id: string
  /** Drawn in the status bar at the foot of the page; reads the open page from the panel context. */
  component: ComponentType
}

export interface PluginDefinition {
  /** Stable id. Never rename once released: it is the saved key. */
  id: string
  nameKey: MessageKey
  descriptionKey: MessageKey
  defaultOn: boolean
  commands?: readonly PluginCommand[]
  ribbon?: PluginRibbonItem
  panel?: PluginPanelView
  status?: PluginStatusItem
  /** A row in the sidebar's Quick-access list. */
  sidebar?: PluginSidebarItem
}

export type OwnedCommand = PluginCommand & { pluginId: string }
export type OwnedRibbonItem = PluginRibbonItem & { pluginId: string }
export type OwnedPanelView = PluginPanelView & { pluginId: string }
export type OwnedSidebarItem = PluginSidebarItem & { pluginId: string }
export type OwnedStatusItem = PluginStatusItem & { pluginId: string }

export interface PluginRegistry {
  /** Adds a plugin. Throws if the id is taken. */
  registerPlugin: (def: PluginDefinition) => void
  /** All plugins, on or off, in registration order (for Settings). */
  plugins: () => readonly PluginDefinition[]
  isEnabled: (id: string) => boolean
  /** Throws for an unknown id. Saves the choice and tells subscribers. */
  setEnabled: (id: string, on: boolean) => void
  /** Only of plugins that are on. */
  commands: () => OwnedCommand[]
  ribbonItems: () => OwnedRibbonItem[]
  panelViews: () => OwnedPanelView[]
  statusItems: () => OwnedStatusItem[]
  sidebarItems: () => OwnedSidebarItem[]
  /** Calls `fn` after every change; returns the way to stop. */
  subscribe: (fn: () => void) => () => void
  /** Changes whenever the plugins or a switch change (for useSyncExternalStore). */
  version: () => number
}

/** Preference key (stored as "learning-notes:plugins.enabled"). */
export const PLUGINS_PREF_KEY = 'plugins.enabled'

type Switches = Record<string, boolean>

const isSwitches = (v: unknown): v is Switches =>
  typeof v === 'object' &&
  v !== null &&
  !Array.isArray(v) &&
  Object.values(v).every((x) => typeof x === 'boolean')

/** `storage` undefined = this browser's own storage (the app); tests pass a fake. */
export function createPluginRegistry(storage?: PrefStorage): PluginRegistry {
  const defs = new Map<string, PluginDefinition>()
  const listeners = new Set<() => void>()
  let counter = 0
  const saved = (): Switches =>
    readPref(PLUGINS_PREF_KEY, isSwitches, {}, storage)
  const bump = () => {
    counter++
    for (const l of [...listeners]) l()
  }

  const isEnabled = (id: string) => {
    const def = defs.get(id)
    if (!def) return false
    return saved()[id] ?? def.defaultOn
  }
  const on = () => [...defs.values()].filter((d) => isEnabled(d.id))

  return {
    registerPlugin(def) {
      if (defs.has(def.id)) {
        throw new Error(`Plugin already registered: ${def.id}`)
      }
      defs.set(def.id, def)
      bump()
    },
    plugins: () => [...defs.values()],
    isEnabled,
    setEnabled(id, value) {
      if (!defs.has(id)) throw new Error(`Unknown plugin: ${id}`)
      writePref(PLUGINS_PREF_KEY, { ...saved(), [id]: value }, storage)
      bump()
    },
    commands: () =>
      on().flatMap((d) =>
        (d.commands ?? []).map((c) => ({ ...c, pluginId: d.id })),
      ),
    ribbonItems: () =>
      on().flatMap((d) => (d.ribbon ? [{ ...d.ribbon, pluginId: d.id }] : [])),
    panelViews: () =>
      on().flatMap((d) => (d.panel ? [{ ...d.panel, pluginId: d.id }] : [])),
    statusItems: () =>
      on().flatMap((d) => (d.status ? [{ ...d.status, pluginId: d.id }] : [])),
    sidebarItems: () =>
      on().flatMap((d) =>
        d.sidebar ? [{ ...d.sidebar, pluginId: d.id }] : [],
      ),
    subscribe(fn) {
      listeners.add(fn)
      return () => void listeners.delete(fn)
    },
    version: () => counter,
  }
}

/** The app's registry. Built-in plugins join it in builtins.ts. */
export const pluginRegistry = createPluginRegistry()
