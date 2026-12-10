import { expect, test, type Page } from './frameFixture.ts'
import {
  addPage,
  createNotebook,
  openPage,
  runCommand,
  typeInEditor,
  waitForSaved,
} from './helpers.ts'

/**
 * Ticket 04: the right side panel. Page A links to page B with a real note
 * link; on B the Backlinks tab lists A and a click opens A. Outgoing links and
 * Outline follow the open page; open/closed and the tab are remembered.
 */
const ON = '/?flags=foundation.shell'
test.use({ viewport: { width: 1336, height: 800 } })

const panel = (page: Page) =>
  page.getByRole('complementary', { name: 'Side panel' })
const toggle = (page: Page) => page.getByRole('button', { name: 'Side panel' })
const titleField = (page: Page) =>
  page.getByRole('textbox', { name: 'Page title' })

/** B "Heart sounds" (with a heading S2) and A "Murmurs" that links to B; A is open. */
async function twoPages(page: Page) {
  await page.goto(ON)
  await expect(page.locator('.sh-frame')).toBeVisible()
  await createNotebook(page, 'Cardiology', 'Heart sounds')
  await typeInEditor(page, '## S2')
  await addPage(page, 'Cardiology', 'Murmurs')
  await page.locator('.bn-editor').click()
  await page.keyboard.type('A murmur is systolic; see [[')
  const picker = page.getByRole('dialog', { name: 'Link to a page' })
  await expect(picker).toBeVisible()
  await page.keyboard.type('heart')
  await expect(picker.getByRole('option').first()).toContainText('Heart sounds')
  await page.keyboard.press('Enter')
  await expect(picker).toBeHidden()
  await expect(page.locator('.bn-editor .note-link')).toHaveText('Heart sounds')
  await waitForSaved(page)
}

test('Backlinks lists the page that links here; a click opens it', async ({
  page,
}) => {
  await twoPages(page)
  await openPage(page, 'Heart sounds')
  await expect(panel(page)).toBeHidden()
  await toggle(page).click()
  await expect(panel(page)).toBeVisible()
  await expect(
    panel(page).getByRole('tab', { name: 'Backlinks' }),
  ).toHaveAttribute('aria-selected', 'true')
  const item = panel(page).getByRole('button', { name: /Murmurs/ })
  await expect(item).toBeVisible()
  await item.click()
  await expect(titleField(page)).toHaveValue('Murmurs')
  // The panel follows the open page: Murmurs has no backlinks, but one outgoing link.
  await expect(panel(page)).toContainText('No pages link here yet')
  await panel(page).getByRole('tab', { name: 'Outgoing links' }).click()
  await panel(page).getByRole('button', { name: 'Heart sounds' }).click()
  await expect(titleField(page)).toHaveValue('Heart sounds')
})

test('Outline lists the headings and a click scrolls to one', async ({
  page,
}) => {
  await twoPages(page)
  await openPage(page, 'Heart sounds')
  await toggle(page).click()
  await panel(page).getByRole('tab', { name: 'Outline' }).click()
  const heading = panel(page).getByRole('button', { name: 'S2' })
  await expect(heading).toBeVisible()
  await heading.click()
  await expect(
    page
      .locator('.bn-editor h2, .bn-editor [data-content-type="heading"]')
      .first(),
  ).toBeVisible()
})

test('open/closed and the tab are remembered; the command and keys work', async ({
  page,
}) => {
  await twoPages(page)
  await openPage(page, 'Heart sounds')
  const box = await toggle(page).boundingBox()
  expect(box!.width).toBeGreaterThanOrEqual(44)
  expect(box!.height).toBeGreaterThanOrEqual(44)

  await toggle(page).focus()
  await page.keyboard.press('Enter')
  await expect(panel(page)).toBeVisible()
  // Arrow keys move between the tabs.
  await panel(page).getByRole('tab', { name: 'Backlinks' }).focus()
  await page.keyboard.press('ArrowRight')
  await page.keyboard.press('ArrowRight')
  await expect(
    panel(page).getByRole('tab', { name: 'Outline' }),
  ).toHaveAttribute('aria-selected', 'true')
  await expect(panel(page).getByRole('tab', { name: 'Outline' })).toBeFocused()

  await page.reload()
  await expect(panel(page)).toBeVisible()
  await expect(
    panel(page).getByRole('tab', { name: 'Outline' }),
  ).toHaveAttribute('aria-selected', 'true')

  // The command closes it, and opens it again.
  await runCommand(page, 'side panel')
  await expect(panel(page)).toBeHidden()
  await runCommand(page, 'side panel')
  await expect(panel(page)).toBeVisible()
  await panel(page).getByRole('button', { name: 'Close side panel' }).click()
  await expect(panel(page)).toBeHidden()
})

test('every tab title fits the panel at its default width, none clipped', async ({
  page,
}) => {
  await page.goto(ON)
  await expect(page.locator('.sh-frame')).toBeVisible()
  await toggle(page).click()
  await expect(panel(page)).toBeVisible()
  const strip = panel(page).locator('.sp-tabs')
  await expect(strip.getByRole('tab')).toHaveCount(4)
  const fits = await strip.evaluate((el) => {
    const box = el.getBoundingClientRect()
    const tabs = [...el.children].map((c) => c.getBoundingClientRect())
    return {
      // The strip does not scroll sideways ...
      noScroll: el.scrollWidth <= el.clientWidth,
      // ... and the last title ends with room to spare (at least 4 px).
      slack: box.right - tabs[tabs.length - 1].right,
    }
  })
  expect(fits.noScroll).toBe(true)
  expect(fits.slack).toBeGreaterThanOrEqual(4)
})
