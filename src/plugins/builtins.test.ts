import { afterEach, describe, expect, it } from 'vitest'
import { resetFlags, setFlag } from '../app/flags'
import { registerBuiltinPlugins } from './builtins'
import { pluginRegistry } from './registry'

describe('built-in plugins', () => {
  it('Word count is registered, on by default, and registering twice is safe', () => {
    registerBuiltinPlugins()
    registerBuiltinPlugins()
    expect(pluginRegistry.plugins().map((p) => p.id)).toEqual([
      'word-count',
      'backlinks',
      'outgoing-links',
      'outline',
      'excalidraw',
      'graph',
      'tags',
    ])
    expect(pluginRegistry.isEnabled('word-count')).toBe(true)
  })

  it('Backlinks, Outgoing links and Outline offer side panel views, in this order', () => {
    registerBuiltinPlugins()
    expect(pluginRegistry.panelViews().map((v) => v.pluginId)).toEqual([
      'backlinks',
      'outgoing-links',
      'outline',
      'tags',
    ])
  })
  it('Excalidraw offers New board as a command and a ribbon item', () => {
    registerBuiltinPlugins()
    expect(pluginRegistry.isEnabled('excalidraw')).toBe(true)
    expect(pluginRegistry.commands().map((c) => c.id)).toContain(
      'excalidraw.new',
    )
    expect(pluginRegistry.ribbonItems().map((c) => c.id)).toContain(
      'excalidraw.new',
    )
  })

  it('Graph offers Open graph view as a command and a ribbon item', () => {
    registerBuiltinPlugins()
    expect(pluginRegistry.isEnabled('graph')).toBe(true)
    expect(pluginRegistry.commands().map((c) => c.id)).toContain('graph.open')
    expect(pluginRegistry.ribbonItems().map((c) => c.id)).toContain(
      'graph.open',
    )
  })

  it('Word count and Backlinks add status items, in this order', () => {
    registerBuiltinPlugins()
    expect(pluginRegistry.statusItems().map((i) => i.pluginId)).toEqual([
      'word-count',
      'backlinks',
    ])
  })
})

describe('built-in plugin sidebar rows', () => {
  it('Boards and Graph each offer a sidebar row that knows its own screen', () => {
    registerBuiltinPlugins()
    const rows = pluginRegistry.sidebarItems()
    expect(rows.map((r) => r.pluginId)).toEqual(['excalidraw', 'graph'])
    expect(rows[0].isActive({ kind: 'board' })).toBe(true)
    expect(rows[0].isActive({ kind: 'graph' })).toBe(false)
    expect(rows[1].isActive({ kind: 'graph' })).toBe(true)
  })
})

describe('Tags plugin', () => {
  it('is on by default and offers a Show tags command and a side panel tab', () => {
    registerBuiltinPlugins()
    expect(pluginRegistry.isEnabled('tags')).toBe(true)
    expect(pluginRegistry.commands().map((c) => c.id)).toContain('tags.show')
    expect(pluginRegistry.panelViews().map((v) => v.pluginId)).toContain('tags')
  })

  afterEach(() => resetFlags())

  it('Show tags is offered only in the new shell, like Toggle side panel', () => {
    registerBuiltinPlugins()
    const cmd = pluginRegistry.commands().find((c) => c.id === 'tags.show')
    setFlag('foundation.shell', false)
    expect(cmd?.when?.()).toBe(false)
    setFlag('foundation.shell', true)
    expect(cmd?.when?.()).toBe(true)
  })
})
