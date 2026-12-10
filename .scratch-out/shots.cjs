const { chromium } = require('playwright')
;(async () => {
  const b = await chromium.launch()
  for (const theme of ['graphite', 'day']) {
    for (const [w, h] of [[1400, 900], [820, 1180]]) {
      const ctx = await b.newContext({ viewport: { width: w, height: h }, ignoreHTTPSErrors: true })
      await ctx.addInitScript((theme) => {
        const set = (k, v) => localStorage.setItem('learning-notes:' + k, v)
        set('devicePicker.done', 'true'); set('onboarding.done', 'true'); set('accountGate.off', '1'); set('firstUse.seen', 'true')
        set('theme', JSON.stringify(theme))
        set('sidePanel', JSON.stringify({ open: true, tab: 'backlinks' }))
      }, theme)
      const page = await ctx.newPage()
      await page.goto('https://localhost:5305/?flags=foundation.shell')
      await page.getByRole('button', { name: 'Create notebook' }).click()
      await page.waitForTimeout(800)
      await page.keyboard.type('Heart sounds')
      await page.keyboard.press('Enter')
      await page.waitForTimeout(1500)
      await page.screenshot({ path: `.scratch-out/shots/sidepanel-${theme}-${w}-a.png` })
      await ctx.close()
    }
  }
  await b.close()
})().catch((e) => { console.error(e); process.exit(1) })
