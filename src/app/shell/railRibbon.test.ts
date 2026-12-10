// @vitest-environment jsdom
import { createElement as h } from 'react'
import { Shapes } from 'lucide-react'
import { act } from 'react'
import { afterEach, describe, expect, it, vi } from 'vitest'
import {
  $,
  $$,
  byLabel,
  click,
  cleanDom,
  mount,
} from '../../design/parts/testHelpers'
import { pluginRegistry } from '../../plugins/registry'
import { Rail, type SpaceNavProps } from './Rail'

vi.mock('./GearMenu', () => ({
  GearMenu: ({
    trigger,
  }: {
    trigger: (p: { open: boolean; onClick: () => void }) => unknown
  }) => trigger({ open: false, onClick: () => {} }),
}))

afterEach(() => {
  cleanDom()
  localStorage.clear()
})

const run = vi.fn()
pluginRegistry.registerPlugin({
  id: 'rail-demo',
  nameKey: 'boards.new',
  descriptionKey: 'boards.new',
  defaultOn: true,
  ribbon: { id: 'rail-demo.go', labelKey: 'boards.new', icon: Shapes, run },
})

const props: SpaceNavProps = {
  spaces: ['home', 'notebooks'],
  current: 'notebooks',
  onSelect: vi.fn(),
  due: 0,
  gear: {
    theme: 'night',
    onTheme: vi.fn(),
  } as unknown as SpaceNavProps['gear'],
}

describe('Rail ribbon items (ticket 08)', () => {
  it('draws the ribbon item of a plugin that is on, named by its label, below the spaces', () => {
    mount(h(Rail, props))
    const btn = byLabel('New board')
    expect(btn).not.toBeNull()
    expect(btn?.querySelector('svg')).not.toBeNull()
    const spaces = $('[data-space="notebooks"]')!
    expect(
      spaces.compareDocumentPosition(btn!) & Node.DOCUMENT_POSITION_FOLLOWING,
    ).toBeTruthy()
    expect($$('[data-ribbon-sep]')).toHaveLength(1)
  })

  it('runs the item on click', () => {
    mount(h(Rail, props))
    click(byLabel('New board')!)
    expect(run).toHaveBeenCalledTimes(1)
  })

  it('disappears, with its separator, when the plugin is switched off', () => {
    mount(h(Rail, props))
    act(() => pluginRegistry.setEnabled('rail-demo', false))
    expect(byLabel('New board')).toBeNull()
    expect($('[data-ribbon-sep]')).toBeNull()
    act(() => pluginRegistry.setEnabled('rail-demo', true))
    expect(byLabel('New board')).not.toBeNull()
  })
})
