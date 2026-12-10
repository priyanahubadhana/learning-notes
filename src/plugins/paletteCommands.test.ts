import { describe, expect, it, vi } from 'vitest'
import { createPluginRegistry } from './registry'
import { paletteCommands } from './paletteCommands'
import { setAppActions, type AppActions } from '../app/tools/toolRuntime'
import type { PrefStorage } from '../app/uiPrefs'
import { resetFlags, setFlag } from '../app/flags'

const storage = (): PrefStorage => {
  const m = new Map<string, string>()
  return {
    getItem: (k) => m.get(k) ?? null,
    setItem: (k, v) => void m.set(k, v),
  }
}

describe('paletteCommands', () => {
  it('lists the core commands and those of plugins that are on, not of plugins that are off', () => {
    setFlag('foundation.shell', true)
    const reg = createPluginRegistry(storage())
    const hello = vi.fn()
    reg.registerPlugin({
      id: 'demo',
      nameKey: 'plugins.wordCount.name',
      descriptionKey: 'plugins.wordCount.description',
      defaultOn: true,
      commands: [
        { id: 'demo.hello', nameKey: 'plugins.wordCount.name', run: hello },
      ],
    })
    const ids = () => paletteCommands(reg).map((c) => c.id)
    expect(ids()).toEqual([
      'core.settings',
      'core.theme',
      'core.sidePanel',
      'demo.hello',
    ])
    reg.setEnabled('demo', false)
    expect(ids()).toEqual(['core.settings', 'core.theme', 'core.sidePanel'])
    resetFlags()
  })

  it('does not offer "Toggle side panel" while the new shell is off (no dead commands)', () => {
    resetFlags()
    const ids = paletteCommands(createPluginRegistry(storage())).map(
      (c) => c.id,
    )
    expect(ids).toEqual(['core.settings', 'core.theme'])
    setFlag('foundation.shell', true)
    expect(
      paletteCommands(createPluginRegistry(storage())).map((c) => c.id),
    ).toContain('core.sidePanel')
    resetFlags()
  })

  it('core commands ask the app: Open settings, Switch theme', () => {
    const openSettings = vi.fn()
    const cycleTheme = vi.fn()
    setAppActions({ openSettings, cycleTheme } as unknown as AppActions)
    const cmds = paletteCommands(createPluginRegistry(storage()))
    cmds.find((c) => c.id === 'core.settings')!.run()
    cmds.find((c) => c.id === 'core.theme')!.run()
    expect(openSettings).toHaveBeenCalledWith()
    expect(cycleTheme).toHaveBeenCalled()
    setAppActions(null)
  })
})
