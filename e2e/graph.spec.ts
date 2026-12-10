// Browser types for code that runs inside the page.
/// <reference lib="dom" />
import { expect, test, type Page } from '@playwright/test'
import { buildGraph } from '../src/graph/graphData.ts'
import { layoutGraph } from '../src/graph/graphLayout.ts'
import { project } from '../src/graph/graphNav.ts'
import { addPage, createNotebook, readStores, waitForSaved } from './helpers.ts'

/**
 * Ticket 06: the Graph view. Two pages linked with [[ ]] show as 2 dots and 1
 * line; a click on a dot opens that page; the keyboard does the same.
 */
test.use({ viewport: { width: 1200, height: 800 } })

/** Every page and link as saved in the database. */
async function saved(page: Page) {
  const { pages, links } = await readStores(page, ['pages', 'links'])
  return {
    pages: pages as { id: string; title: string; deletedAt: number | null }[],
    links: links as { fromPageId: string; toPageId: string }[],
  }
}

/** Puts every page except the named ones in the Trash (straight in the database), so the graph holds only them. */
async function trashAllBut(page: Page, keep: string[]) {
  await page.evaluate(
    (titles) =>
      new Promise<void>((resolve, reject) => {
        const open = indexedDB.open('learning-notes')
        open.onerror = () => reject(open.error)
        open.onsuccess = () => {
          const tx = open.result.transaction('pages', 'readwrite')
          const store = tx.objectStore('pages')
          const all = store.getAll()
          all.onsuccess = () => {
            for (const p of all.result)
              if (!titles.includes(p.title) && p.deletedAt === null)
                store.put({ ...p, deletedAt: Date.now() })
          }
          tx.oncomplete = () => {
            open.result.close()
            resolve()
          }
        }
      }),
    keep,
  )
}

test.beforeEach(async ({ page }) => {
  await page.goto('/')
  await createNotebook(page, 'Cardiology', 'Heart sounds')
  await addPage(page, 'Cardiology', 'Murmurs')
  await page.locator('.bn-editor').click()
  await page.keyboard.type('See ')
  await page.keyboard.type('[[')
  await expect(
    page.getByRole('dialog', { name: 'Link to a page' }),
  ).toBeVisible()
  await page.keyboard.type('heart')
  await expect(
    page
      .getByRole('dialog', { name: 'Link to a page' })
      .getByRole('option')
      .first(),
  ).toContainText('Heart sounds')
  await page.keyboard.press('Enter')
  await waitForSaved(page)
  // The link list is rebuilt after the save: wait until the link is in it.
  await expect
    .poll(
      async () => {
        const { pages, links } = await saved(page)
        return links.some(
          (l) =>
            pages.find((p) => p.id === l.toPageId)?.title === 'Heart sounds',
        )
      },
      { timeout: 15_000 },
    )
    .toBe(true)
  await trashAllBut(page, ['Heart sounds', 'Murmurs'])
  await page.reload()
})

test('two linked pages show 2 dots and 1 line; clicking a dot opens that page', async ({
  page,
}) => {
  await page.getByTestId('sidebar-graph').click()
  await expect(page).toHaveURL(/#\/graph$/)
  const canvas = page.getByTestId('graph-canvas')
  await expect(canvas).toBeVisible()
  await expect(canvas).toHaveAttribute('data-nodes', '2')
  await expect(canvas).toHaveAttribute('data-edges', '1')

  // Where the dot of "Heart sounds" is drawn: the same layout the page runs.
  const { pages, links } = await saved(page)
  const graph = buildGraph(pages, links)
  const heart = pages.find((p) => p.title === 'Heart sounds')!
  const box = (await canvas.boundingBox())!
  const dot = project(
    layoutGraph(graph).get(heart.id)!,
    Math.floor(box.width),
    Math.floor(box.height),
  )
  await canvas.click({ position: { x: dot.x, y: dot.y } })
  await expect(page).toHaveURL(new RegExp(`#/page/${heart.id}$`))
  await expect(page.getByRole('textbox', { name: 'Page title' })).toHaveValue(
    'Heart sounds',
  )
})

test('the keyboard reaches every dot and Enter opens it', async ({ page }) => {
  // Come to the graph from Murmurs: that page is marked and announced first.
  const { pages, links } = await saved(page)
  const murmurs = pages.find((p) => p.title === 'Murmurs')!
  await page.goto(`/#/page/${murmurs.id}`)
  await page.getByTestId('sidebar-graph').click()
  const canvas = page.getByTestId('graph-canvas')
  await expect(canvas).toHaveAttribute('data-nodes', '2')
  await canvas.focus()
  await expect(canvas).toBeFocused()
  const now = page.locator('#graph-now')
  await expect(now).toHaveText(/^Murmurs\. Links: 1/)
  // Page order follows the random ids, so Murmurs may be first or last: move
  // towards the other dot (Tab at the last dot would leave the canvas).
  const order = buildGraph(pages, links).nodes.map((n) => n.id)
  await page.keyboard.press(
    order.indexOf(murmurs.id) === 0 ? 'Tab' : 'Shift+Tab',
  )
  await expect(now).toHaveText(/^Heart sounds\. Links: 1/)
  await page.keyboard.press('Enter')
  await expect(page.getByRole('textbox', { name: 'Page title' })).toHaveValue(
    'Heart sounds',
  )
})

test('the dot marked is the page you came from, not the last one opened', async ({
  page,
}) => {
  const { pages } = await saved(page)
  const heart = pages.find((p) => p.title === 'Heart sounds')!
  // Murmurs was opened last (in beforeEach); come from Heart sounds instead.
  await page.goto(`/#/page/${heart.id}`)
  await page.getByTestId('sidebar-graph').click()
  const canvas = page.getByTestId('graph-canvas')
  await expect(canvas).toHaveAttribute('data-nodes', '2')
  await canvas.focus()
  await expect(page.locator('#graph-now')).toHaveText(/^Heart sounds\. /)
})

test('a page in the Trash is not drawn', async ({ page }) => {
  await page.goto('/#/graph')
  await expect(page.getByTestId('graph-canvas')).toHaveAttribute(
    'data-nodes',
    '2',
  )
  // Trash Murmurs straight in the database, then reopen the graph.
  await trashAllBut(page, ['Murmurs'])
  await page.reload()
  await expect(page.getByTestId('graph-canvas')).toHaveAttribute(
    'data-nodes',
    '1',
  )
  await expect(page.getByTestId('graph-canvas')).toHaveAttribute(
    'data-edges',
    '0',
  )
})
