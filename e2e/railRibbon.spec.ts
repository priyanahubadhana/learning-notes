import { expect, test } from './frameFixture.ts'

/** Ticket 08: plugin ribbon items are icon buttons in the rail, and go with their switch. */
test.use({ viewport: { width: 1336, height: 720 } })

const rail = (page: import('@playwright/test').Page) =>
  page.locator('[data-shell-rail]')

test('the rail shows the ribbon items of plugins that are on, 44 px each', async ({
  page,
}) => {
  await page.goto('/?flags=foundation.shell')
  const board = rail(page).getByRole('button', { name: 'New board' })
  const graph = rail(page).getByRole('button', { name: 'Open graph view' })
  await expect(board).toBeVisible()
  await expect(graph).toBeVisible()
  for (const b of [board, graph]) {
    const box = await b.boundingBox()
    expect(box!.width).toBeGreaterThanOrEqual(44)
    expect(box!.height).toBeGreaterThanOrEqual(44)
  }
})

test('a plugin that is off leaves no ribbon button', async ({ page }) => {
  await page.addInitScript(() =>
    localStorage.setItem(
      'learning-notes:plugins.enabled',
      JSON.stringify({ graph: false }),
    ),
  )
  await page.goto('/?flags=foundation.shell')
  await expect(
    rail(page).getByRole('button', { name: 'New board' }),
  ).toBeVisible()
  await expect(
    rail(page).getByRole('button', { name: 'Open graph view' }),
  ).toHaveCount(0)
})
