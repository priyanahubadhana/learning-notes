import { describe, expect, it, vi } from 'vitest'
import { Shapes } from 'lucide-react'
import { createPluginRegistry, type PluginDefinition } from './registry'
import type { PrefStorage } from '../app/uiPrefs'

function fakeStorage(): PrefStorage {
  const m = new Map<string, string>()
  return {
    getItem: (k) => m.get(k) ?? null,
    setItem: (k, v) => void m.set(k, v),
  }
}

const Panel = () => null

const sample = (over: Partial<PluginDefinition> = {}): PluginDefinition => ({
  id: 'demo',
  nameKey: 'plugins.wordCount.name',
  descriptionKey: 'plugins.wordCount.description',
  defaultOn: true,
  commands: [
    { id: 'demo.hello', nameKey: 'plugins.wordCount.name', run: () => {} },
  ],
  ribbon: {
    id: 'demo.ribbon',
    labelKey: 'plugins.wordCount.name',
    run: () => {},
  },
  panel: {
    id: 'demo.panel',
    titleKey: 'plugins.wordCount.name',
    component: Panel,
  },
  status: { id: 'demo.status', component: Panel },
  ...over,
})

describe('plugin registry', () => {
  it('sidebarItems returns the sidebar rows of plugins that are on only', () => {
    const r = createPluginRegistry(fakeStorage())
    r.registerPlugin(
      sample({
        sidebar: {
          id: 'demo.row',
          labelKey: 'plugins.wordCount.name',
          icon: Shapes,
          isActive: (route) => route.kind === 'board',
          run: () => {},
        },
      }),
    )
    const [row] = r.sidebarItems()
    expect([row.id, row.pluginId]).toEqual(['demo.row', 'demo'])
    expect(row.isActive({ kind: 'board' })).toBe(true)
    expect(row.isActive({ kind: 'graph' })).toBe(false)
    r.setEnabled('demo', false)
    expect(r.sidebarItems()).toEqual([])
  })

  it('lists a registered plugin, on by default', () => {
    const r = createPluginRegistry(fakeStorage())
    r.registerPlugin(sample())
    expect(r.plugins().map((p) => p.id)).toEqual(['demo'])
    expect(r.isEnabled('demo')).toBe(true)
  })

  it('a plugin that is off by default starts off', () => {
    const r = createPluginRegistry(fakeStorage())
    r.registerPlugin(sample({ defaultOn: false }))
    expect(r.isEnabled('demo')).toBe(false)
  })

  it('returns commands, ribbon items and panel views of plugins that are on', () => {
    const r = createPluginRegistry(fakeStorage())
    r.registerPlugin(sample())
    expect(r.commands().map((c) => c.id)).toEqual(['demo.hello'])
    expect(r.ribbonItems().map((c) => c.id)).toEqual(['demo.ribbon'])
    expect(r.panelViews().map((c) => c.id)).toEqual(['demo.panel'])
  })

  it('statusItems returns the status items of plugins that are on only', () => {
    const r = createPluginRegistry(fakeStorage())
    r.registerPlugin(sample())
    r.registerPlugin(sample({ id: 'plain', status: undefined }))
    expect(r.statusItems().map((c) => [c.id, c.pluginId])).toEqual([
      ['demo.status', 'demo'],
    ])
    r.setEnabled('demo', false)
    expect(r.statusItems()).toEqual([])
  })

  it('returns nothing of a plugin that is off', () => {
    const r = createPluginRegistry(fakeStorage())
    r.registerPlugin(sample())
    r.setEnabled('demo', false)
    expect(r.isEnabled('demo')).toBe(false)
    expect(r.commands()).toEqual([])
    expect(r.ribbonItems()).toEqual([])
    expect(r.panelViews()).toEqual([])
    r.setEnabled('demo', true)
    expect(r.commands()).toHaveLength(1)
  })

  it('remembers the switch for the next start', () => {
    const storage = fakeStorage()
    const first = createPluginRegistry(storage)
    first.registerPlugin(sample())
    first.setEnabled('demo', false)
    const second = createPluginRegistry(storage)
    second.registerPlugin(sample())
    expect(second.isEnabled('demo')).toBe(false)
  })

  it('tells subscribers when a switch changes, and stops after unsubscribe', () => {
    const r = createPluginRegistry(fakeStorage())
    r.registerPlugin(sample())
    const seen = vi.fn()
    const off = r.subscribe(seen)
    r.setEnabled('demo', false)
    expect(seen).toHaveBeenCalledTimes(1)
    off()
    r.setEnabled('demo', true)
    expect(seen).toHaveBeenCalledTimes(1)
  })

  it('refuses two plugins with the same id', () => {
    const r = createPluginRegistry(fakeStorage())
    r.registerPlugin(sample())
    expect(() => r.registerPlugin(sample())).toThrow(/demo/)
  })

  it('treats an unknown plugin as off', () => {
    const r = createPluginRegistry(fakeStorage())
    expect(r.isEnabled('nope')).toBe(false)
    expect(() => r.setEnabled('nope', true)).toThrow(/nope/)
  })

  it('ignores a damaged saved value', () => {
    const storage = fakeStorage()
    storage.setItem('learning-notes:plugins.enabled', '"junk"')
    const r = createPluginRegistry(storage)
    r.registerPlugin(sample())
    expect(r.isEnabled('demo')).toBe(true)
  })
})
