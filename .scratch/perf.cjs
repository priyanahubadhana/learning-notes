// Speed check of the app. Usage: node perf.cjs <url> <label> [runs]
// Measures: first paint, largest paint, time until the sidebar is usable, JS heap,
// typing responsiveness (Event Timing), and opening a long page.
const { chromium } = require('playwright')
const url = process.argv[2]
const label = process.argv[3] || 'app'
const runs = +(process.argv[4] || 3)
const prefs = {
  'learning-notes:devicePicker.done': 'true',
  'learning-notes:onboarding.done': 'true',
  'learning-notes:accountGate.off': '1',
  'learning-notes:toolbar.lastToolOffered': 'true',
  'learning-notes:firstUse.seen': 'true',
}
const med = (a) => [...a].sort((x, y) => x - y)[Math.floor(a.length / 2)]

async function once(b, i) {
  const ctx = await b.newContext({ viewport: { width: 1400, height: 900 }, ignoreHTTPSErrors: true })
  await ctx.addInitScript((s) => {
    for (const k in s) localStorage.setItem(k, s[k])
    window.__ev = []
    window.__lcp = 0
    new PerformanceObserver((l) => l.getEntries().forEach((e) => (window.__lcp = e.startTime))).observe({ type: 'largest-contentful-paint', buffered: true })
    new PerformanceObserver((l) => l.getEntries().forEach((e) => window.__ev.push(e.duration))).observe({ type: 'event', durationThreshold: 16, buffered: true })
  }, prefs)
  const p = await ctx.newPage()
  const t0 = Date.now()
  await p.goto(url, { waitUntil: 'load' })
  await p.getByText('Create notebook').first().waitFor({ timeout: 60000 })
  const ready = Date.now() - t0
  const paint = await p.evaluate(() => {
    const fcp = performance.getEntriesByName('first-contentful-paint')[0]
    return { fcp: fcp ? fcp.startTime : -1, lcp: window.__lcp }
  })
  // Make a notebook and type into its page.
  await p.getByRole('button', { name: 'Create notebook' }).click()
  await p.keyboard.type('Perf')
  await p.keyboard.press('Enter')
  await p.waitForTimeout(2000)
  await p.keyboard.press('Escape')
  const body = p.locator('.bn-editor, [contenteditable="true"]').first()
  await body.click()
  await p.evaluate(() => (window.__ev = []))
  const text = 'The mitochondria is the powerhouse of the cell. '
  const tType = Date.now()
  for (let k = 0; k < 6; k++) {
    await p.keyboard.type(text, { delay: 0 })
    await p.keyboard.press('Enter')
  }
  const typeMs = Date.now() - tType
  const typed = text.length * 6 + 6
  const ev = await p.evaluate(() => window.__ev)
  // A long page: paste 400 paragraphs, then reload and time the page opening.
  const long = Array.from({ length: 400 }, (_, n) => `Paragraph ${n}: ${text.repeat(3)}`).join('\n\n')
  await p.evaluate((t) => {
    const dt = new DataTransfer()
    dt.setData('text/plain', t)
    document.activeElement.dispatchEvent(new ClipboardEvent('paste', { clipboardData: dt, bubbles: true, cancelable: true }))
  }, long)
  await p.waitForTimeout(4000)
  const t1 = Date.now()
  await p.reload({ waitUntil: 'load' })
  await p.getByText('Paragraph 399', { exact: false }).first().waitFor({ timeout: 60000 }).catch(() => {})
  const longOpen = Date.now() - t1
  const heap = await p.evaluate(() => (performance.memory ? performance.memory.usedJSHeapSize / 1048576 : -1))
  await ctx.close()
  return { ready, fcp: paint.fcp, lcp: paint.lcp, msPerChar: typeMs / typed, slowEvents: ev.length, worstEvent: ev.length ? Math.max(...ev) : 0, longOpen, heapMB: heap }
}

;(async () => {
  const b = await chromium.launch()
  const all = []
  for (let i = 0; i < runs; i++) all.push(await once(b, i))
  await b.close()
  const keys = Object.keys(all[0])
  const out = { label, runs, median: Object.fromEntries(keys.map((k) => [k, +med(all.map((r) => r[k])).toFixed(1)])), all }
  console.log(JSON.stringify(out, null, 1))
})()
