// PreToolUse (sandbox round 2): data-loss git commands, pushes to main, approved pictures,
// and switching the hooks off. Exit 2 blocks with the reason on stderr.
import { readFileSync, existsSync } from 'node:fs'
import { input } from './lib.mjs'

const d = input()
const t = d.tool_input || {}
const root = process.env.CLAUDE_PROJECT_DIR || process.cwd()
const fail = (msg) => {
  console.error(`Blocked by the rule guard: ${msg} This is a never-ever rule (CLAUDE.md). Stop and ask the owner.`)
  process.exit(2)
}

if (d.tool_name === 'Bash') {
  const segs = String(t.command || '').split(/[;&|\n]+/).map((s) => s.trim())
  for (const s of segs) {
    // Rule 3: never lose work or data.
    if (/\brm\b/.test(s) && /\s-[a-z]*r[a-z]*\b/i.test(s) && /\s-[a-z]*f[a-z]*\b|--force/i.test(s))
      fail('rm with -r and -f deletes folders without asking.')
    if (/\bgit\s+(checkout|restore)\b.*\s\.(\s|$)/.test(s)) fail('this throws away all unsaved changes.')
    if (/\bgit\s+stash\s+(drop|clear)\b/.test(s)) fail('this deletes saved work in the stash.')
    if (/\bgit\s+branch\s+.*(-D\b|--delete\s+--force|-d\s+--force)/.test(s)) fail('this force-deletes a branch.')
    if (/\bgit\s+clean\b/.test(s)) fail('git clean deletes untracked files.')
    // Rule 5: never push to main.
    if (/\bgit\s+push\b/.test(s) && /(^|[\s:+])(refs\/heads\/)?main(\s|$)/.test(s)) fail('this pushes to main. Open a pull request.')
  }
  process.exit(0)
}

const p = String(t.file_path || '').replace(/\\/g, '/')
const rel = p.startsWith(root) ? p.slice(root.length + 1) : p
// Rule 6: never change an approved picture without the owner.
const list = `${root}/docs/design/approved-pictures.txt`
const globs = existsSync(list)
  ? readFileSync(list, 'utf8').split('\n').map((l) => l.trim()).filter((l) => l && !l.startsWith('#'))
  : []
const globRe = (g) => new RegExp('^' + g.replace(/[.+^${}()|[\]\\]/g, '\\$&').replace(/\*\*/g, '§').replace(/\*/g, '[^/]*').replace(/§/g, '.*') + '$')
if (globs.some((g) => globRe(g).test(rel))) fail(`${rel} is an approved picture.`)
// Rule 7: never switch the guards off.
if (/\.claude\/settings(\.local)?\.json$/.test(rel)) {
  const after = String(t.new_string ?? t.content ?? '')
  if (/disableAllHooks"\s*:\s*true/.test(after)) fail('this switches every hook off.')
}
process.exit(0)
