import { useSyncExternalStore } from 'react'
import { readPref, writePref, type PrefStorage } from '../app/uiPrefs'

/**
 * The right side panel's state: open or closed, and which plugin's tab is
 * showing. Remembered on this device (uiPrefs key "sidePanel"). The top-bar
 * button, the "Toggle side panel" command and the panel itself share one store.
 */
export interface SidePanelState {
  open: boolean
  /** The plugin id of the tab chosen last (null: the first one). */
  tab: string | null
}

export const SIDE_PANEL_PREF_KEY = 'sidePanel'

const isState = (v: unknown): v is SidePanelState =>
  typeof v === 'object' &&
  v !== null &&
  typeof (v as SidePanelState).open === 'boolean' &&
  ((v as SidePanelState).tab === null ||
    typeof (v as SidePanelState).tab === 'string')

export function createSidePanelStore(storage?: PrefStorage) {
  let state = readPref<SidePanelState>(
    SIDE_PANEL_PREF_KEY,
    isState,
    { open: false, tab: null },
    storage,
  )
  const listeners = new Set<() => void>()
  const set = (next: SidePanelState) => {
    state = next
    writePref(SIDE_PANEL_PREF_KEY, next, storage)
    for (const l of [...listeners]) l()
  }
  return {
    get: () => state,
    setOpen: (open: boolean) => set({ ...state, open }),
    toggle: () => set({ ...state, open: !state.open }),
    setTab: (tab: string) => set({ ...state, tab }),
    subscribe(fn: () => void) {
      listeners.add(fn)
      return () => void listeners.delete(fn)
    },
  }
}

/** The app's side panel state. */
export const sidePanel = createSidePanelStore()

export function useSidePanel(): SidePanelState {
  return useSyncExternalStore(sidePanel.subscribe, sidePanel.get)
}
