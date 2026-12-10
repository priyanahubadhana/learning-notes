import { expect, test, type Page } from './frameFixture.ts'
import { addPage, createNotebook, openPage, typeInEditor } from './helpers.ts'

/**
 * Ticket 05: the status bar. Typing changes the word count; "N backlinks"
 * is a 44 px button that opens the side panel on the Backlinks tab.
 */
const ON = '/?flags=foundation.shell'
test.use({ viewport: { width: 1336, height: 800 } })

const bar = (page: Page) => page.getByRole('status', { name: 'Page status' })

test('typing changes the word count', async ({ page }) => {
  await page.goto(ON)
  await expect(page.locator('.sh-frame')).toBeVisible()
  await createNotebook(page, 'Cardiology', 'Heart sounds')
  await expect(bar(page)).toContainText('0 words')
  await typeInEditor(page, 'one two three')
  await expect(bar(page)).toContainText('3 words')
  await page.locator('.bn-editor').click()
  await page.keyboard.press('End')
  await page.keyboard.type(' four five')
  await expect(bar(page)).toContainText('5 words')
})

test('the backlinks item opens the side panel on the Backlinks tab', async ({
  page,
}) => {
  await page.goto(ON)
  await expect(page.locator('.sh-frame')).toBeVisible()
  await createNotebook(page, 'Cardiology', 'Heart sounds')
  await addPage(page, 'Cardiology', 'Murmurs')
  await page.locator('.bn-editor').click()
  await page.keyboard.type('see [[')
  const picker = page.getByRole('dialog', { name: 'Link to a page' })
  await expect(picker).toBeVisible()
  await page.keyboard.type('heart')
  await expect(picker.getByRole('option').first()).toContainText('Heart sounds')
  await page.keyboard.press('Enter')
  await expect(page.locator('.bn-editor .note-link')).toHaveText('Heart sounds')
  await openPage(page, 'Heart sounds')
  const item = bar(page).getByRole('button', { name: '1 backlink' })
  await expect(item).toBeVisible()
  expect((await item.boundingBox())?.height).toBeGreaterThanOrEqual(44)
  await item.click()
  const panel = page.getByRole('complementary', { name: 'Side panel' })
  await expect(panel.getByRole('tab', { name: 'Backlinks' })).toHaveAttribute(
    'aria-selected',
    'true',
  )
  await expect(panel).toContainText('Murmurs')
})
