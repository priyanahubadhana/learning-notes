// Browser types for code that runs inside the page.
/// <reference lib="dom" />
import type { Page } from '@playwright/test'
import { expect, test } from './frameFixture.ts'
import { readStores } from './helpers.ts'

/** Excalidraw boards: New board, draw a rectangle, reload, it is still there. */

test.use({ viewport: { width: 1200, height: 800 } })

/** The boards as saved in the database. */
async function savedBoards(page: Page) {
  return (await readStores(page, ['boards'])).boards as {
    id: string
    title: string
    scene: { elements: { isDeleted?: boolean; type: string }[] }
  }[]
}

test('new board, draw a rectangle, reload, it is still there', async ({
  page,
}) => {
  await page.goto('/#/board')
  await page.getByTestId('board-new').click()
  await expect(page).toHaveURL(/#\/board\/.+/)
  const canvas = page.locator('canvas.interactive')
  await expect(canvas).toBeVisible({ timeout: 30_000 })

  // Rename it.
  const title = page.getByTestId('board-title')
  await title.fill('My plan')
  await title.press('Enter')

  // Pick the rectangle tool by keyboard and drag on the canvas.
  await canvas.click({ position: { x: 400, y: 60 } })
  await page.keyboard.press('r')
  const box = (await canvas.boundingBox())!
  const x = box.x + 300
  const y = box.y + 200
  await page.mouse.move(x, y)
  await page.mouse.down()
  await page.mouse.move(x + 120, y + 80, { steps: 8 })
  await page.mouse.up()

  // The save is debounced (500 ms): wait until it is in the database.
  await expect
    .poll(async () => {
      const [b] = await savedBoards(page)
      return b?.scene.elements.filter((e) => !e.isDeleted).length
    })
    .toBe(1)

  await page.reload()
  await expect(page.locator('canvas.interactive')).toBeVisible({
    timeout: 30_000,
  })
  const [b] = await savedBoards(page)
  expect(b.title).toBe('My plan')
  expect(b.scene.elements.filter((e) => !e.isDeleted)).toHaveLength(1)
  expect(b.scene.elements[0].type).toBe('rectangle')
  await expect(page.getByTestId('board-title')).toHaveValue('My plan')

  // The board is in the list, reachable from the sidebar row too.
  await page.getByText('All boards').click()
  await expect(page.getByTestId('board-list')).toContainText('My plan')
})

test('the Boards row in the sidebar opens the list', async ({ page }) => {
  await page.goto('/')
  await page.getByTestId('sidebar-boards').click()
  await expect(page.getByTestId('board-list')).toBeVisible()
})

test('deleting a board asks first, then offers Undo', async ({ page }) => {
  await page.goto('/#/board')
  await page.getByTestId('board-new').click()
  await expect(page.getByTestId('board-screen')).toBeVisible()
  await page.getByText('All boards').click()
  const list = page.getByTestId('board-list')
  await expect(list).toContainText('Untitled board')

  // Cancel keeps it.
  await list.getByRole('button', { name: 'Delete board' }).click()
  const dialog = page.getByRole('dialog', { name: 'Delete this board?' })
  await dialog.getByRole('button', { name: 'Cancel' }).click()
  await expect(dialog).toBeHidden()
  expect(await savedBoards(page)).toHaveLength(1)
  await expect(list).toContainText('Untitled board')

  // Delete goes, and the toast brings it back.
  await list.getByRole('button', { name: 'Delete board' }).click()
  await dialog.getByRole('button', { name: 'Delete' }).click()
  await expect(list).not.toContainText('Untitled board')
  await page.getByRole('button', { name: 'Undo' }).click()
  await expect(list).toContainText('Untitled board')
})

test('a board is saved at once when the tab goes hidden', async ({ page }) => {
  await page.goto('/#/board')
  await page.getByTestId('board-new').click()
  const canvas = page.locator('canvas.interactive')
  await expect(canvas).toBeVisible({ timeout: 30_000 })
  await canvas.click({ position: { x: 400, y: 60 } })
  await page.keyboard.press('r')
  const box = (await canvas.boundingBox())!
  await page.mouse.move(box.x + 300, box.y + 200)
  await page.mouse.down()
  await page.mouse.move(box.x + 420, box.y + 280, { steps: 8 })
  await page.mouse.up()
  // Hide the tab before the 500 ms wait is over.
  await page.evaluate(() => {
    Object.defineProperty(document, 'visibilityState', {
      configurable: true,
      get: () => 'hidden',
    })
    document.dispatchEvent(new Event('visibilitychange'))
  })
  await expect
    .poll(
      async () => {
        const [b] = await savedBoards(page)
        return b?.scene.elements.filter((e) => !e.isDeleted).length
      },
      { timeout: 300 },
    )
    .toBe(1)
})
