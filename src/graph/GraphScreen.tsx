import { useEffect, useMemo, useRef, useState } from 'react'
import { useLiveQuery } from 'dexie-react-hooks'
import type { LearningNotesDB } from '../core/db'
import { t } from '../i18n/t'
import { routeToHash } from '../app/router'
import { pageCameFrom } from './graphCurrent'
import { type Graph } from './graphData'
import { loadGraph } from './graphService'
import { layoutGraph, type Point } from './graphLayout'
import { hitTest, moveFocus, project, type FocusMove } from './graphNav'

const ARROWS: Record<string, FocusMove> = {
  ArrowLeft: 'left',
  ArrowRight: 'right',
  ArrowUp: 'up',
  ArrowDown: 'down',
}

/** Opens a page by its address; the app's router does the rest. */
const openPageHash = (id: string) => {
  location.hash = routeToHash({ kind: 'page', id })
}

/** The Graph view (#/graph): pages as dots, note links as lines. */
export function GraphScreen({ db }: { db: LearningNotesDB }) {
  const data = useLiveQuery(() => loadGraph(db), [db])
  // The page you came from is marked; read once when the screen opens.
  const [currentId] = useState(pageCameFrom)
  if (!data) return null
  return (
    <div
      className="flex h-full min-h-80 w-full flex-col p-4"
      data-testid="graph-screen"
    >
      <h1 className="mb-2 text-lg font-semibold">{t('graph.title')}</h1>
      {data.nodes.length === 0 ? (
        <p className="text-muted">{t('graph.empty')}</p>
      ) : (
        <GraphCanvas graph={data} currentId={currentId} />
      )}
    </div>
  )
}

type Colours = {
  edge: string
  dot: string
  accent: string
  ink: string
  bg: string
  font: string
}

/** The theme's colours, read from its CSS variables so every theme works. */
function readColours(el: Element): Colours {
  const s = getComputedStyle(el)
  const v = (name: string) => {
    const value = s.getPropertyValue(name).trim()
    if (value) return value
    // A missing token is a bug: shout in dev, draw in the text colour in a build.
    if (import.meta.env.DEV)
      throw new Error(`Graph: CSS variable ${name} is missing`)
    return 'currentColor'
  }
  return {
    edge: v('--color-line-strong'),
    dot: v('--color-ink-soft'),
    accent: v('--color-accent'),
    ink: v('--color-ink'),
    bg: v('--color-surface-0'),
    font: `${s.fontSize} ${v('--font-sans')}`,
  }
}

function GraphCanvas({
  graph,
  currentId,
}: {
  graph: Graph
  currentId: string | null
}) {
  const wrap = useRef<HTMLDivElement>(null)
  const canvas = useRef<HTMLCanvasElement>(null)
  const [size, setSize] = useState({ w: 600, h: 400 })
  const [theme, setTheme] = useState(0)
  const positions = useMemo(() => layoutGraph(graph), [graph])
  const order = useMemo(() => graph.nodes.map((n) => n.id), [graph])
  const titles = useMemo(
    () => new Map(graph.nodes.map((n) => [n.id, n.title])),
    [graph],
  )
  const degree = useMemo(() => {
    const d = new Map<string, number>()
    for (const e of graph.edges) {
      d.set(e.from, (d.get(e.from) ?? 0) + 1)
      d.set(e.to, (d.get(e.to) ?? 0) + 1)
    }
    return d
  }, [graph])
  const [focusId, setFocusId] = useState<string | null>(null)
  const [hasFocus, setHasFocus] = useState(false)
  const start =
    currentId && positions.has(currentId) ? currentId : (order[0] ?? null)
  const focused = focusId && positions.has(focusId) ? focusId : start

  useEffect(() => {
    const el = wrap.current
    if (!el) return
    const measure = () =>
      setSize({
        w: Math.max(200, Math.floor(el.clientWidth)),
        h: Math.max(200, Math.floor(el.clientHeight)),
      })
    measure()
    const ro = new ResizeObserver(measure)
    ro.observe(el)
    // Redraw when the theme changes.
    const mo = new MutationObserver(() => setTheme((n) => n + 1))
    mo.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ['data-theme', 'class'],
    })
    return () => {
      ro.disconnect()
      mo.disconnect()
    }
  }, [])

  useEffect(() => {
    const cv = canvas.current
    const ctx = cv?.getContext('2d')
    if (!cv || !ctx) return
    const dpr = window.devicePixelRatio || 1
    cv.width = size.w * dpr
    cv.height = size.h * dpr
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
    const c = readColours(cv)
    ctx.clearRect(0, 0, size.w, size.h)
    ctx.lineWidth = 1
    ctx.strokeStyle = c.edge
    ctx.globalAlpha = 0.6
    ctx.beginPath()
    for (const e of graph.edges) {
      const a = project(positions.get(e.from)!, size.w, size.h)
      const b = project(positions.get(e.to)!, size.w, size.h)
      ctx.moveTo(a.x, a.y)
      ctx.lineTo(b.x, b.y)
    }
    ctx.stroke()
    ctx.globalAlpha = 1
    ctx.font = c.font
    ctx.textAlign = 'center'
    ctx.textBaseline = 'top'
    const label = (id: string, p: Point, colour: string) => {
      const text = titles.get(id) || t('graph.untitled')
      ctx.lineWidth = 3
      ctx.strokeStyle = c.bg
      ctx.strokeText(text, p.x, p.y + 11)
      ctx.fillStyle = colour
      ctx.fillText(text, p.x, p.y + 11)
    }
    const showAll = graph.nodes.length <= 40
    for (const n of graph.nodes) {
      const p = project(positions.get(n.id)!, size.w, size.h)
      const isCurrent = n.id === currentId
      ctx.beginPath()
      ctx.arc(p.x, p.y, isCurrent ? 8 : 5.5, 0, Math.PI * 2)
      ctx.fillStyle = isCurrent ? c.accent : c.dot
      ctx.fill()
      if (showAll || isCurrent) label(n.id, p, c.ink)
    }
    if (hasFocus && focused) {
      const p = project(positions.get(focused)!, size.w, size.h)
      ctx.beginPath()
      ctx.arc(p.x, p.y, 12, 0, Math.PI * 2)
      ctx.lineWidth = 2
      ctx.strokeStyle = c.accent
      ctx.stroke()
      label(focused, p, c.ink)
    }
  }, [graph, positions, titles, size, currentId, focused, hasFocus, theme])

  const onKeyDown = (e: React.KeyboardEvent) => {
    if (!focused) return
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault()
      openPageHash(focused)
      return
    }
    const move: FocusMove | undefined =
      e.key === 'Tab' ? (e.shiftKey ? 'prev' : 'next') : ARROWS[e.key]
    if (!move) return
    const to = moveFocus(positions, order, focused, move)
    if (to === null) return // Tab at an end: focus leaves the canvas.
    e.preventDefault()
    setFocusId(to)
  }

  const onClick = (e: React.MouseEvent) => {
    const r = e.currentTarget.getBoundingClientRect()
    const id = hitTest(
      positions,
      size.w,
      size.h,
      e.clientX - r.left,
      e.clientY - r.top,
    )
    if (id) openPageHash(id)
  }

  return (
    <div ref={wrap} className="relative min-h-0 flex-1">
      <canvas
        ref={canvas}
        data-testid="graph-canvas"
        data-nodes={graph.nodes.length}
        data-edges={graph.edges.length}
        tabIndex={0}
        role="application"
        aria-label={t('graph.label')}
        aria-describedby="graph-now"
        style={{ width: size.w, height: size.h }}
        className="block rounded-lg bg-surface-0 text-sm"
        onKeyDown={onKeyDown}
        onClick={onClick}
        onFocus={() => setHasFocus(true)}
        onBlur={() => setHasFocus(false)}
      />
      <p id="graph-now" className="sr-only" aria-live="polite">
        {focused
          ? t('graph.focused', {
              title: titles.get(focused) || t('graph.untitled'),
              count: degree.get(focused) ?? 0,
            })
          : ''}
      </p>
    </div>
  )
}
