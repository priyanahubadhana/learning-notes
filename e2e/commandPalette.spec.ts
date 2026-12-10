import { expect, test, type Page } from './frameFixture.ts'
import { palette } from './helpers.ts'

/**
 * Ticket 03: the command palette. Ctrl+P opens it (and not the print dialog),
 * typing filters, Enter runs, Esc closes and gives focus back, and the
 * commands of a plugin that is off do not show.
 */
const ON = '/?flags=foundation.shell'
test.use({ viewport: { width: 1336, height: 720 } })

async function start(page: Page) {
  await page.goto(ON)
  await expect(page.locator('.sh-frame')).toBeVisible()
}
const ALL_COMMANDS = [
  'Open settings',
  'Switch theme',
  'Toggle side panel',
  'Show tags',
  'New board',
  'Open graph view',
]

test('Ctrl+P opens the palette, typing filters, Enter runs the command', async ({
  page,
}) => {
  await start(page)
  await page.keyboard.press('Control+p')
  await expect(palette(page)).toBeVisible()
  // Every command of every plugin that is on, by name (a new plugin command
  // is added here on purpose, so the list stays exact).
  for (const name of ALL_COMMANDS)
    await expect(page.getByRole('option', { name })).toBeVisible()
  await expect(page.getByRole('option')).toHaveCount(ALL_COMMANDS.length)
  await page.keyboard.type('THEME switch')
  await expect(page.getByRole('option')).toHaveCount(1)
  const before = await page.locator('html').getAttribute('data-theme')
  await page.keyboard.press('Enter')
  await expect(palette(page)).toBeHidden()
  await expect(page.locator('html')).not.toHaveAttribute(
    'data-theme',
    before ?? '',
  )
})

test('Down and Up move the highlight; Enter runs the highlighted command', async ({
  page,
}) => {
  await start(page)
  await page.keyboard.press('Control+p')
  await expect(page.getByRole('option').first()).toHaveAttribute(
    'aria-selected',
    'true',
  )
  await page.keyboard.press('ArrowDown')
  await expect(page.getByRole('option').nth(1)).toHaveAttribute(
    'aria-selected',
    'true',
  )
  await page.keyboard.press('ArrowUp')
  await page.keyboard.press('Enter')
  await expect(page).toHaveURL(/#\/settings/)
})

test('the print key is cancelled', async ({ page }) => {
  await start(page)
  await page.evaluate(() => {
    ;(window as unknown as { __p: boolean[] }).__p = []
    window.addEventListener(
      'keydown',
      (e) => {
        if (e.code === 'KeyP')
          (window as unknown as { __p: boolean[] }).__p.push(e.defaultPrevented)
      },
      true,
    )
  })
  await page.keyboard.press('Control+p')
  await expect(palette(page)).toBeVisible()
  const seen = await page.evaluate(
    () => (window as unknown as { __p: boolean[] }).__p,
  )
  expect(seen).toEqual([true])
})

test('the top-bar button opens it; Esc closes it and focus returns to the button', async ({
  page,
}) => {
  await start(page)
  const btn = page.getByRole('button', { name: 'Command palette' })
  const box = await btn.boundingBox()
  expect(box!.width).toBeGreaterThanOrEqual(44)
  expect(box!.height).toBeGreaterThanOrEqual(44)
  await btn.focus()
  await page.keyboard.press('Enter')
  await expect(palette(page)).toBeVisible()
  await page.keyboard.press('Escape')
  await expect(palette(page)).toBeHidden()
  await expect(btn).toBeFocused()
})

test('Open settings runs from a click', async ({ page }) => {
  await start(page)
  await page.keyboard.press('Control+p')
  await page.getByRole('option', { name: 'Open settings' }).click()
  await expect(page).toHaveURL(/#\/settings/)
})

test('with the new shell off, Ctrl+P is left to the browser (print)', async ({
  page,
}) => {
  await page.goto('/?flags=')
  await expect(page.locator('.sh-frame')).toHaveCount(0)
  await page.evaluate(() => {
    ;(window as unknown as { __p: boolean[] }).__p = []
    window.addEventListener('keydown', (e) => {
      if (e.code === 'KeyP')
        (window as unknown as { __p: boolean[] }).__p.push(e.defaultPrevented)
    })
  })
  await page.keyboard.press('Control+p')
  await expect(palette(page)).toBeHidden()
  const seen = await page.evaluate(
    () => (window as unknown as { __p: boolean[] }).__p,
  )
  expect(seen).toEqual([false])
})
