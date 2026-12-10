import { readFileSync } from 'node:fs'
import { describe, expect, it } from 'vitest'
import { THEME_SWATCH } from './theme'

const css = readFileSync('src/design/tokens.css', 'utf8')

/** The --color-accent of the Graphite theme block in tokens.css. */
function graphiteAccent(): string {
  const start = css.indexOf(":root[data-theme='graphite'] {")
  const block = css.slice(start, css.indexOf('\n}', start))
  return /--color-accent:\s*(#[0-9a-f]{6})/i.exec(block)![1]
}

describe('THEME_SWATCH', () => {
  it('the Graphite swatch accent equals the --color-accent token', () => {
    expect(THEME_SWATCH.graphite.accent.toLowerCase()).toBe(
      graphiteAccent().toLowerCase(),
    )
  })
})
