import { Excalidraw } from '@excalidraw/excalidraw'
import '@excalidraw/excalidraw/index.css'
import { useEffect, useRef } from 'react'
import type { Board, BoardScene } from '../core/types'
import type { Theme } from '../app/theme'
import { isDarkTheme } from '../app/theme'
import { sceneFromExcalidraw, sceneSignature } from './boardScene'

/**
 * The drawing surface. This file is the only one that imports Excalidraw, so
 * the library (and its CSS) load only when a board is opened (see
 * BoardScreen: React.lazy). Saves are debounced on Excalidraw's onChange.
 */

// Self-hosted fonts (the default is a CDN, which the app's CSP blocks).
const assets = globalThis as { EXCALIDRAW_ASSET_PATH?: string }
assets.EXCALIDRAW_ASSET_PATH = `${import.meta.env.BASE_URL}excalidraw-assets/`

const SAVE_DELAY_MS = 500

export default function BoardCanvas({
  board,
  theme,
  onSave,
}: {
  board: Board
  theme: Theme
  onSave: (scene: BoardScene) => void
}) {
  const pending = useRef<BoardScene | null>(null)
  const timer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined)
  const lastSaved = useRef(
    sceneSignature(board.scene.elements, board.scene.appState),
  )
  const saveRef = useRef(onSave)
  useEffect(() => {
    saveRef.current = onSave
  })

  const flush = () => {
    clearTimeout(timer.current)
    const scene = pending.current
    pending.current = null
    if (scene) saveRef.current(scene)
  }
  // Save what is waiting when the board closes or the tab is hidden. Phones and
  // tablets often skip `pagehide` when the app is switched away, so the tab
  // going hidden saves too.
  useEffect(() => {
    const onVisibility = () => {
      if (document.visibilityState === 'hidden') flush()
    }
    window.addEventListener('pagehide', flush)
    document.addEventListener('visibilitychange', onVisibility)
    return () => {
      window.removeEventListener('pagehide', flush)
      document.removeEventListener('visibilitychange', onVisibility)
      flush()
    }
  }, [])

  return (
    <Excalidraw
      theme={isDarkTheme(theme) ? 'dark' : 'light'}
      initialData={{
        elements: board.scene.elements as never,
        appState: board.scene.appState as never,
        files: board.scene.files as never,
      }}
      onChange={(elements, appState, files) => {
        const sig = sceneSignature(elements, appState as never)
        if (sig === lastSaved.current) return
        lastSaved.current = sig
        pending.current = sceneFromExcalidraw(elements, appState, files)
        clearTimeout(timer.current)
        timer.current = setTimeout(flush, SAVE_DELAY_MS)
      }}
    />
  )
}
