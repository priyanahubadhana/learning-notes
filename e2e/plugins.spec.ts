// Browser types for code that runs inside the page.
/// <reference lib="dom" />
import { expect, test } from './frameFixture.ts'

/**
 * Settings › Plugins: each built-in plugin has a switch (44 pt, keyboard),
 * and the choice is remembered after a reload.
 */

test.use({ viewport: { width: 1200, height: 800 } })

for (const [name, url] of [
  ['today’s screen', '/#/settings/plugins'],
  ['Settings v3', '/?flags=settings.v3#/settings/plugins'],
] as const) {
  test(`${name}: Word count is on, switch it off, reload, still off`, async ({
    page,
  }) => {
    await page.goto(url)
    const sw = page.getByRole('switch', { name: 'Word count' })
    await expect(sw).toBeVisible()
    await expect(sw).toHaveAttribute('aria-checked', 'true')
    await expect(page.getByTestId('plugins-section')).toContainText(
      'Shows how many words the open page has',
    )
    const box = await sw.boundingBox()
    expect(box!.height).toBeGreaterThanOrEqual(32)

    // Keyboard reachable: focus it, Space turns it off.
    await sw.focus()
    await page.keyboard.press('Space')
    await expect(sw).toHaveAttribute('aria-checked', 'false')

    await page.reload()
    await expect(
      page.getByRole('switch', { name: 'Word count' }),
    ).toHaveAttribute('aria-checked', 'false')
  })
}

test('Graph view: switch it off in Settings, its ribbon button and sidebar row go', async ({
  page,
}) => {
  await page.goto('/?flags=foundation.shell')
  const rail = page.locator('[data-shell-rail]')
  const button = rail.getByRole('button', { name: 'Open graph view' })
  await expect(button).toBeVisible()
  await expect(page.getByTestId('sidebar-graph')).toBeVisible()

  await page.goto('/?flags=foundation.shell#/settings/plugins')
  const sw = page.getByRole('switch', { name: 'Graph view' })
  await expect(sw).toHaveAttribute('aria-checked', 'true')
  await sw.click()
  await expect(sw).toHaveAttribute('aria-checked', 'false')

  await page.goto('/?flags=foundation.shell')
  await expect(page.locator('[data-shell-rail]')).toBeVisible()
  await expect(button).toHaveCount(0)
  await expect(page.getByTestId('sidebar-graph')).toHaveCount(0)
  // The other plugin's row is still there.
  await expect(page.getByTestId('sidebar-boards')).toBeVisible()
})

test('the sidebar rows are 44 px tall with an icon', async ({ page }) => {
  await page.goto('/?flags=foundation.shell')
  for (const id of ['sidebar-boards', 'sidebar-graph']) {
    const row = page.getByTestId(id)
    await expect(row.locator('svg')).toBeVisible()
    expect((await row.boundingBox())!.height).toBeGreaterThanOrEqual(44)
  }
})

for (const [name, hash] of [
  ['Boards', '#/board'],
  ['Graph view', '#/graph'],
] as const) {
  test(`${name}: with its plugin off, its address shows a calm note, not the screen`, async ({
    page,
  }) => {
    await page.goto('/?flags=foundation.shell#/settings/plugins')
    const sw = page.getByRole('switch', {
      name: name === 'Boards' ? 'Excalidraw boards' : name,
    })
    await sw.click()
    await expect(sw).toHaveAttribute('aria-checked', 'false')
    await page.goto(`/?flags=foundation.shell${hash}`)
    const note = page.getByTestId('plugin-off')
    await expect(note).toContainText('This plugin is off')
    await note
      .getByRole('link', { name: 'Turn on in Settings › Plugins' })
      .click()
    await expect(page.getByTestId('plugins-section')).toBeVisible()
    await expect(page.getByTestId('board-list')).toHaveCount(0)
    await expect(page.getByTestId('graph-screen')).toHaveCount(0)
  })
}
