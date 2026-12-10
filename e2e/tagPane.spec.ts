import { expect, test, type Page } from './frameFixture.ts'
import {
  addPage,
  createNotebook,
  openGroup,
  palette,
  runCommand,
} from './helpers.ts'

/**
 * Ticket 12: the Tags plugin. A side panel tab lists every tag with its page
 * count (most used first); a click opens the tag view; "Show tags" opens the
 * panel on that tab; Settings › Plugins switches it all off.
 */
const ON = '/?flags=foundation.shell'
test.use({ viewport: { width: 1336, height: 800 } })

const panel = (page: Page) =>
  page.getByRole('complementary', { name: 'Side panel' })
const pageTags = (page: Page) => page.getByRole('group', { name: 'Page tags' })

async function tagThisPage(page: Page, name: string) {
  await pageTags(page).getByRole('button', { name: '+ Add tag' }).click()
  await page.keyboard.type(name)
  await page.keyboard.press('Enter')
  await expect(
    pageTags(page).locator('.tag-chip', { hasText: `#${name}` }),
  ).toBeVisible()
}

/** Exams on two pages, Rare on one. */
async function threePages(page: Page) {
  await page.goto(ON)
  await expect(page.locator('.sh-frame')).toBeVisible()
  await createNotebook(page, 'Cardiology', 'Heart sounds')
  await openGroup(page, 'Tags')
  await tagThisPage(page, 'Exams')
  await tagThisPage(page, 'Rare')
  await addPage(page, 'Cardiology', 'Murmurs')
  await tagThisPage(page, 'Exams')
}

test('Show tags opens the panel on the Tags tab, most used first; a click opens the tag view', async ({
  page,
}) => {
  await threePages(page)
  await runCommand(page, 'Show tags')
  await expect(panel(page)).toBeVisible()
  await expect(panel(page).getByRole('tab', { name: 'Tags' })).toHaveAttribute(
    'aria-selected',
    'true',
  )
  const rows = panel(page).getByTestId('tags-panel').getByRole('button')
  await expect(rows).toHaveText([/Exams\s*2/, /Rare\s*1/])
  expect((await rows.first().boundingBox())!.height).toBeGreaterThanOrEqual(44)

  await rows.nth(1).click()
  await expect(page).toHaveURL(/#\/search\?q=/)
  await expect(page.getByText('Heart sounds').first()).toBeVisible()
})

test('a page in the Trash is not counted', async ({ page }) => {
  await threePages(page)
  await page.evaluate(
    () =>
      new Promise<void>((resolve, reject) => {
        const open = indexedDB.open('learning-notes')
        open.onerror = () => reject(open.error)
        open.onsuccess = () => {
          const tx = open.result.transaction('pages', 'readwrite')
          const store = tx.objectStore('pages')
          const all = store.getAll()
          all.onsuccess = () => {
            for (const p of all.result)
              if (p.title === 'Murmurs') store.put({ ...p, deletedAt: 1 })
          }
          tx.oncomplete = () => {
            open.result.close()
            resolve()
          }
        }
      }),
  )
  await page.reload()
  await expect(page.locator('.sh-frame')).toBeVisible()
  await runCommand(page, 'Show tags')
  await expect(
    panel(page).getByTestId('tags-panel').getByRole('button'),
  ).toHaveText([/Exams\s*1/, /Rare\s*1/])
})

test('switching Tags off in Settings removes the tab and the command', async ({
  page,
}) => {
  await page.goto(ON)
  await expect(page.locator('.sh-frame')).toBeVisible()
  await page.keyboard.press('Control+p')
  await expect(palette(page)).toBeVisible()
  await page.keyboard.type('Show tags')
  await expect(page.getByRole('option')).toHaveCount(1)
  await page.keyboard.press('Escape')
  await expect(palette(page)).toBeHidden()

  await page.goto(`${ON}#/settings/plugins`)
  const sw = page.getByRole('switch', { name: 'Tags' })
  await expect(sw).toHaveAttribute('aria-checked', 'true')
  await sw.click()
  await expect(sw).toHaveAttribute('aria-checked', 'false')

  await page.goto(ON)
  await page.reload()
  await expect(page.locator('.sh-frame')).toBeVisible()
  await page.getByRole('button', { name: 'Side panel' }).click()
  await expect(panel(page).getByRole('tab', { name: 'Tags' })).toHaveCount(0)
  await expect(panel(page).getByRole('tab', { name: 'Outline' })).toBeVisible()
  await page.keyboard.press('Control+p')
  await expect(palette(page)).toBeVisible()
  await page.keyboard.type('Show tags')
  await expect(page.getByRole('option', { name: /Show tags/ })).toHaveCount(0)
})
