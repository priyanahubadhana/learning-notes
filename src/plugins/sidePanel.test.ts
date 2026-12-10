import { describe, expect, it, vi } from 'vitest'
import { createSidePanelStore } from './sidePanel'
import { paletteCommands } from './paletteCommands'
import { createPluginRegistry } from './registry'
import { rightColumn } from '../app/shell/columns'
import type { PrefStorage } from '../app/uiPrefs'
import { resetFlags, setFlag } from '../app/flags'

const storage = (): PrefStorage => {
  const m = new Map<string, string>()
  return {
    getItem: (k) => m.get(k) ?? null,
    setItem: (k, v) => void m.set(k, v),
  }
}

describe('side panel state', () => {
  it('starts closed, toggles, tells subscribers, and is remembered with its tab', () => {
    const s = storage()
    const a = createSidePanelStore(s)
    const seen = vi.fn()
    a.subscribe(seen)
    expect(a.get()).toEqual({ open: false, tab: null })
    a.toggle()
    a.setTab('outline')
    expect(a.get()).toEqual({ open: true, tab: 'outline' })
    expect(seen).toHaveBeenCalledTimes(2)
    // A new start of the app reads the same storage.
    expect(createSidePanelStore(s).get()).toEqual({
      open: true,
      tab: 'outline',
    })
    a.toggle()
    expect(createSidePanelStore(s).get().open).toBe(false)
  })

  it('ignores damaged saved values', () => {
    const s = storage()
    s.setItem('learning-notes:sidePanel', '{"open":"yes","tab":5}')
    expect(createSidePanelStore(s).get()).toEqual({ open: false, tab: null })
  })
})

describe('Toggle side panel command', () => {
  it('is a core command and toggles the shared panel state', async () => {
    const { sidePanel } = await import('./sidePanel')
    setFlag('foundation.shell', true) // the command is offered only in the new shell
    const cmd = paletteCommands(createPluginRegistry(storage())).find(
      (c) => c.id === 'core.sidePanel',
    )!
    expect(cmd.nameKey).toBe('palette.cmd.sidePanel')
    const before = sidePanel.get().open
    cmd.run()
    expect(sidePanel.get().open).toBe(!before)
    cmd.run()
    expect(sidePanel.get().open).toBe(before)
    resetFlags()
  })
})

describe('rightColumn (where the side panel goes)', () => {
  const base = {
    width: 1336,
    height: 800,
    sidebarHidden: false,
    panelOpen: false,
    sideOver: false,
  }
  it('is hidden while closed', () => {
    expect(rightColumn({ ...base, rightOpen: false })).toBe('hidden')
  })
  it('docks while the page keeps its writing width', () => {
    expect(rightColumn({ ...base, rightOpen: true })).toBe('docked')
  })
  it('opens over the page when docking would squeeze it', () => {
    expect(rightColumn({ ...base, panelOpen: true, rightOpen: true })).toBe(
      'over',
    )
    expect(rightColumn({ ...base, width: 900, rightOpen: true })).toBe('over')
  })
  it('is over the page on a phone', () => {
    expect(rightColumn({ ...base, width: 390, rightOpen: true })).toBe('over')
  })
})
