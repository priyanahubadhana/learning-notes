// Browser types for code that runs inside the page.
/// <reference lib="dom" />
import { expect, test, type Page } from '@playwright/test'
import { mkdirSync } from 'node:fs'
import {
  addPage,
  createNotebook,
  openGroup,
  openPage as openPageRaw,
  runCommand,
  waitForSaved,
} from './helpers.ts'

/**
 * Pictures for the owner's morning report: a small realistic demo (Cardiology
 * with three linked, tagged pages) in the Graphite theme, written to
 * .scratch-out/demo/. Not a test of behaviour; it only has to reach each screen.
 */
const FLAGS =
  '/?flags=foundation.shell,toolbar.v8,toolbar.menu,settings.v3,notebooks.v2,search.v2,home.v2,page.menus,textbox.v2'
const OUT = '.scratch-out/demo'
const EXTRA = '[data-paper-box]:not([data-paper-box="main"])'

test.use({ viewport: { width: 1400, height: 900 } })
test.setTimeout(240_000)

const shot = async (page: Page, name: string) => {
  mkdirSync(OUT, { recursive: true })
  // Let animations and the canvas settle.
  await page.waitForTimeout(600)
  await page.screenshot({ path: `${OUT}/${name}.png` })
}
/** Closes the "Settings now follow you" toast, if it shows, so it does not cover the status bar. */
async function settle(page: Page) {
  const ok = page.getByRole('button', { name: 'OK', exact: true })
  if (await ok.isVisible().catch(() => false)) await ok.click()
}
const panel = (page: Page) =>
  page.getByRole('complementary', { name: 'Side panel' })
/** The side panel is an <aside> too and confuses the sidebar helpers: close it first. */
async function openPage(page: Page, title: string) {
  const close = page.getByRole('button', { name: 'Close side panel' })
  if (await close.isVisible()) await close.click()
  await openPageRaw(page, title)
}
const pageTags = (page: Page) => page.getByRole('group', { name: 'Page tags' })

async function typeLink(page: Page, target: string) {
  await page.keyboard.type('[[')
  const picker = page.getByRole('dialog', { name: 'Link to a page' })
  await expect(picker).toBeVisible()
  await page.keyboard.type(target.slice(0, 5).toLowerCase())
  await expect(picker.getByRole('option').first()).toContainText(target)
  await page.keyboard.press('Enter')
  await expect(picker).toBeHidden()
}

async function tag(page: Page, name: string) {
  await pageTags(page).getByRole('button', { name: '+ Add tag' }).click()
  await page.keyboard.type(name)
  await page.keyboard.press('Enter')
  await expect(
    pageTags(page).locator('.tag-chip', { hasText: `#${name}` }),
  ).toBeVisible()
}

/** Click into the first line of the open page. */
async function focusStart(page: Page) {
  await page.locator('.bn-editor').first().click({ position: { x: 6, y: 8 } })
}

async function openPanel(page: Page, tab: string) {
  if (!(await panel(page).isVisible()))
    await page.getByRole('button', { name: 'Side panel' }).click()
  await expect(panel(page)).toBeVisible()
  await panel(page).getByRole('tab', { name: tab }).click()
}

test('demo pictures', async ({ page }) => {
  const skipped: string[] = []
  // Graphite on every load.
  await page.addInitScript(() => {
    localStorage.setItem('learning-notes:theme', '"graphite"')
  })
  await page.goto(FLAGS)
  await expect(page.locator('.sh-frame')).toBeVisible()

  // 1. The notebook and its three pages.
  await createNotebook(page, 'Cardiology', 'Heart sounds')
  await addPage(page, 'Cardiology', 'Murmurs')
  await addPage(page, 'Cardiology', 'Valves')

  // Valves: plain text, tagged.
  await focusStart(page)
  await page.keyboard.type(
    'Four valves keep the blood moving one way: mitral, tricuspid, aortic and pulmonary.',
  )
  await waitForSaved(page)
  await openGroup(page, 'Tags')
  await tag(page, 'cardio')

  // Murmurs: text with a link to Valves.
  await openPage(page, 'Murmurs')
  await focusStart(page)
  await page.keyboard.type(
    'A murmur is turbulent flow, often from a narrowed or leaky valve. See ',
  )
  await typeLink(page, 'Valves')
  await page.keyboard.type('.')
  await waitForSaved(page)
  await tag(page, 'exam')

  // Heart sounds: heading, text, two links, two tags.
  await openPage(page, 'Heart sounds')
  await focusStart(page)
  await page.keyboard.type('## Normal heart sounds')
  await page.keyboard.press('Enter')
  await page.keyboard.type(
    'S1 is the closing of the mitral and tricuspid valves, S2 the aortic and pulmonary. Extra sounds are written up in ',
  )
  await typeLink(page, 'Murmurs')
  await page.keyboard.type(' and the valve anatomy is in ')
  await typeLink(page, 'Valves')
  await page.keyboard.type('.')
  await waitForSaved(page)
  await tag(page, 'exam')
  await tag(page, 'cardio')

  // 2. A text box on the paper (tap in the empty part under the main text).
  try {
    const sheet = (await page.locator('[data-paper-sheet="1"]').boundingBox())!
    const main = (await page
      .locator('[data-paper-box="main"]')
      .boundingBox())!
    await page.mouse.click(
      sheet.x + sheet.width * 0.35,
      main.y + main.height + 70,
    )
    await expect(page.locator(EXTRA)).toHaveCount(1, { timeout: 5000 })
    await expect(page.locator(EXTRA + ' .bn-editor')).toBeFocused()
    await page.keyboard.type('Listen at the apex for S1, at the base for S2.')
    await page.keyboard.press('Escape')
    await waitForSaved(page)
  } catch {
    skipped.push('text box')
  }
  skipped.push('pen stroke (not attempted)')

  // Wait until the link list is rebuilt before the Backlinks / graph shots.
  await page.waitForTimeout(1500)

  // 01: Heart sounds, side panel on Outline.
  await page.mouse.click(5, 5)
  await openPanel(page, 'Outline')
  await settle(page)
  await shot(page, '01-page')

  // 08 (later) needs Day; 02: Valves with Backlinks.
  await openPage(page, 'Valves')
  await openPanel(page, 'Backlinks')
  await expect(panel(page)).toContainText('Heart sounds')
  await expect(panel(page)).toContainText('Murmurs')
  await shot(page, '02-backlinks')

  // 03: palette.
  await page.keyboard.press('Control+p')
  const dlg = page.getByRole('dialog', { name: 'Command palette' })
  await expect(dlg).toBeVisible()
  await page.keyboard.type('o')
  await shot(page, '03-palette')
  await page.keyboard.press('Escape')
  await expect(dlg).toBeHidden()

  // 04: graph.
  // The sample notebook can appear in a fresh profile; keep only the demo pages in the graph.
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
              if (
                !['Heart sounds', 'Murmurs', 'Valves'].includes(p.title) &&
                p.deletedAt === null
              )
                store.put({ ...p, deletedAt: Date.now() })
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
  await runCommand(page, 'Open graph view')
  await expect(page).toHaveURL(/#\/graph/)
  const canvas = page.getByTestId('graph-canvas')
  await expect(canvas).toHaveAttribute('data-nodes', '3')
  await shot(page, '04-graph')

  // 05: a board with shapes and a label.
  await page.goto('/#/board')
  await page.getByTestId('board-new').click()
  const cv = page.locator('canvas.interactive')
  await expect(cv).toBeVisible({ timeout: 30_000 })
  const title = page.getByTestId('board-title')
  await title.fill('Heart map')
  await title.press('Enter')
  const b = (await cv.boundingBox())!
  const drag = async (key: string, x: number, y: number, w: number, h: number) => {
    await page.keyboard.press(key)
    await page.mouse.move(b.x + x, b.y + y)
    await page.mouse.down()
    await page.mouse.move(b.x + x + w, b.y + y + h, { steps: 8 })
    await page.mouse.up()
  }
  await cv.click({ position: { x: 600, y: 650 } })
  await drag('r', 250, 220, 220, 120)
  await drag('o', 600, 220, 200, 120)
  await drag('d', 450, 420, 160, 160)
  await page.keyboard.press('t')
  await page.mouse.click(b.x + 260, b.y + 160)
  await page.keyboard.type('Blood flow: atria to ventricles')
  await page.keyboard.press('Escape')
  await page.keyboard.press('v')
  await page.mouse.click(b.x + 900, b.y + 640) // empty spot: nothing stays selected
  await shot(page, '05-board')

  // 06: Settings › Plugins.
  await page.goto('/#/settings/plugins')
  await expect(page.getByTestId('plugins-section')).toBeVisible()
  await shot(page, '06-plugins')

  // 07: Tags tab on a page.
  await page.goto(FLAGS + '#/')
  await page.reload()
  await expect(page.locator('.sh-frame')).toBeVisible()
  await openPage(page, 'Heart sounds')
  await openPanel(page, 'Tags')
  await expect(panel(page).getByTestId('tags-panel')).toContainText('exam')
  await shot(page, '07-tags')

  // 08: the same as 01, Day theme.
  await openPanel(page, 'Outline')
  // The stored theme key is overwritten at start (settings sync), so Day is set
  // on the page itself, as the other picture specs do.
  await page.evaluate(() =>
    document.documentElement.setAttribute('data-theme', 'day'),
  )
  await settle(page)
  await shot(page, '08-day')

  // 09: iPad width, Graphite again (panel open as in 01, then closed).
  await page.setViewportSize({ width: 820, height: 1180 })
  await page.reload()
  await expect(page.locator('.sh-frame')).toBeVisible()
  if (!(await panel(page).isVisible()))
    await page.getByRole('button', { name: 'Side panel' }).click()
  await settle(page)
  await shot(page, '09-ipad')
  await page.getByRole('button', { name: 'Close side panel' }).click()
  await settle(page)
  await shot(page, '09b-ipad-panel-closed')

  console.log('DEMO skipped: ' + (skipped.join('; ') || 'nothing'))
})
