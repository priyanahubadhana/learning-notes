#!/usr/bin/env node
// Drive the Learning Notes (Obsidian hybrid) app like a user and keep the proof.
// Usage (from the repo root, with the app running, see SKILL.md "Launch"):
//   node .claude/skills/verify/scripts/verify.mjs doctor
//   node .claude/skills/verify/scripts/verify.mjs shot <hash-route> [name]   e.g. shot '#/graph' graph
//   node .claude/skills/verify/scripts/verify.mjs journey palette-graph
//   node .claude/skills/verify/scripts/verify.mjs journey board
// Env: VERIFY_URL (default http://localhost:5299), VERIFY_THEME (default graphite), VERIFY_WIDTH/HEIGHT,
//      VERIFY_LS (JSON of extra localStorage keys, e.g. '{"learning-notes:sidePanel":"{\\"open\\":true}"}').
// Evidence: .scratch-out/verify/<run>/ (screenshots + log.txt). Never deleted by cleanup.
import { chromium } from 'playwright'
import { mkdirSync, writeFileSync, appendFileSync } from 'node:fs'

const URL = process.env.VERIFY_URL || 'http://localhost:5299'
const THEME = process.env.VERIFY_THEME || 'graphite'
const W = +(process.env.VERIFY_WIDTH || 1400)
const H = +(process.env.VERIFY_HEIGHT || 900)
// The parts that are ON in the live app (src/app/flags.ts: PREVIEW_DEFAULT_ON + phase2b).
const LIVE_FLAGS =
  'foundation.shell,toolbar.v8,toolbar.menu,settings.v3,notebooks.v2,search.v2,home.v2,library.v2,review.v2,page.menus,textbox.v2,update.v2'
const run = `${new Date().toISOString().replace(/[:.]/g, '-')}-${process.argv[2]}`
const out = `.scratch-out/verify/${run}`
mkdirSync(out, { recursive: true })
const log = (m) => (console.log(m), appendFileSync(`${out}/log.txt`, m + '\n'))

async function open() {
  const b = await chromium.launch()
  const ctx = await b.newContext({ viewport: { width: W, height: H }, ignoreHTTPSErrors: true })
  const extra = JSON.parse(process.env.VERIFY_LS || '{}')
  await ctx.addInitScript(([theme, extra]) => {
    const s = {
      'learning-notes:devicePicker.done': 'true',
      'learning-notes:onboarding.done': 'true',
      'learning-notes:accountGate.off': '1',
      'learning-notes:toolbar.lastToolOffered': 'true',
      'learning-notes:firstUse.seen': 'true',
      'learning-notes:theme': JSON.stringify(theme),
      ...extra,
    }
    for (const k in s) if (localStorage.getItem(k) === null) localStorage.setItem(k, s[k])
  }, [THEME, extra])
  const page = await ctx.newPage()
  const errors = []
  page.on('pageerror', (e) => errors.push(String(e)))
  page.on('console', (m) => m.type() === 'error' && errors.push(m.text()))
  await page.goto(`${URL}/?flags=${LIVE_FLAGS}`)
  await page.locator('.sh-frame').waitFor({ timeout: 60000 })
  return { b, page, errors }
}
const shot = async (page, name) => {
  await page.screenshot({ path: `${out}/${name}.png` })
  log(`evidence: ${out}/${name}.png`)
}

const cmds = {
  async doctor() {
    const res = await fetch(`${URL}/version.json`).catch((e) => ({ ok: false, text: async () => String(e) }))
    const body = await res.text()
    // The dev server has no version.json (it answers with the app page); a built preview has one.
    log(`build: ${body.trim().startsWith('{') ? body.trim() : res.ok ? 'dev server (no version.json)' : 'NOT reachable: ' + body}`)
    const { b, page, errors } = await open()
    const theme = await page.locator('html').getAttribute('data-theme')
    const palette = await page.getByRole('button', { name: 'Command palette' }).count()
    log(`shell up: yes · theme: ${theme} · palette button: ${palette ? 'yes' : 'NO'} · page errors: ${errors.length}`)
    await shot(page, 'doctor')
    await b.close()
    if (!palette || errors.length) process.exitCode = 1
  },
  async shot(route = '#/', name = 'shot') {
    const { b, page } = await open()
    await page.evaluate((r) => (location.hash = r), route)
    await page.waitForTimeout(1500)
    await shot(page, name)
    await b.close()
  },
  async journey(which) {
    const { b, page, errors } = await open()
    if (which === 'palette-graph') {
      await page.keyboard.press('Control+p')
      const dlg = page.getByRole('dialog', { name: 'Command palette' })
      await dlg.waitFor()
      await shot(page, '1-palette-open')
      await page.keyboard.type('graph')
      await page.getByRole('option', { name: 'Open graph view' }).waitFor()
      await page.keyboard.press('Enter')
      await page.waitForFunction(() => location.hash.startsWith('#/graph'))
      await page.locator('canvas').first().waitFor()
      await page.waitForTimeout(800)
      await shot(page, '2-graph')
      log(`PASS palette-graph: palette → "graph" → Enter → ${await page.evaluate(() => location.hash)}, canvas drawn`)
    } else if (which === 'board') {
      await page.getByRole('button', { name: 'New board' }).first().click()
      await page.waitForFunction(() => location.hash.startsWith('#/board/'))
      const canvas = page.locator('.excalidraw canvas').last()
      await canvas.waitFor({ timeout: 60000 })
      const box = await canvas.boundingBox()
      await page.mouse.click(box.x + box.width / 2, box.y + box.height / 2)
      await page.keyboard.press('r')
      await page.mouse.move(box.x + box.width * 0.4, box.y + box.height * 0.4)
      await page.mouse.down()
      await page.mouse.move(box.x + box.width * 0.6, box.y + box.height * 0.6, { steps: 8 })
      await page.mouse.up()
      await page.waitForTimeout(1200) // save is debounced 500 ms
      await shot(page, '1-drawn')
      await page.reload()
      await page.locator('.excalidraw canvas').last().waitFor({ timeout: 60000 })
      await page.waitForTimeout(1500)
      const n = await page.evaluate(
        () =>
          new Promise((res) => {
            const r = indexedDB.open('learning-notes')
            r.onsuccess = () => {
              const all = r.result.transaction('boards').objectStore('boards').getAll()
              all.onsuccess = () =>
                res(all.result.flatMap((x) => x.scene?.elements || []).filter((e) => !e.isDeleted).length)
            }
            r.onerror = () => res(-1)
          }),
      )
      await shot(page, '2-after-reload')
      log(`${n >= 1 ? 'PASS' : 'FAIL'} board: ribbon "New board" → draw rectangle → reload → ${n} element(s) saved in IndexedDB`)
      if (n < 1) process.exitCode = 1
    } else throw new Error(`unknown journey ${which}; see features/README.md`)
    if (errors.length) log(`page errors: ${errors.join(' | ')}`)
    await b.close()
  },
}

const [cmd, ...args] = process.argv.slice(2)
if (!cmds[cmd]) {
  console.error('commands: doctor | shot <route> [name] | journey <palette-graph|board>')
  process.exit(2)
}
writeFileSync(`${out}/log.txt`, `run ${run} url ${URL} theme ${THEME} ${W}x${H}\n`)
await cmds[cmd](...args)
