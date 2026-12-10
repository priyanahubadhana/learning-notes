import { describe, expect, it } from 'vitest'
import {
  essentialAppState,
  sceneFromExcalidraw,
  sceneSignature,
} from './boardScene'

describe('board scene', () => {
  it('the signature changes when an element changes, not for the same scene', () => {
    const a = [{ id: 'r1', version: 1, versionNonce: 5 }]
    expect(sceneSignature(a)).toBe(sceneSignature([{ ...a[0] }]))
    expect(sceneSignature(a)).not.toBe(
      sceneSignature([{ id: 'r1', version: 2, versionNonce: 9 }]),
    )
    expect(sceneSignature([])).toBe('')
  })

  it('the signature with view settings changes for background, grid and zoom, not for scrolling', () => {
    const els = [{ id: 'r1', version: 1, versionNonce: 5 }]
    const base = {
      viewBackgroundColor: '#fff',
      gridSize: null,
      zoom: { value: 1 },
      scrollX: 0,
    }
    const sig = sceneSignature(els, base)
    expect(sceneSignature(els, { ...base, scrollX: 40 })).toBe(sig)
    expect(
      sceneSignature(els, { ...base, viewBackgroundColor: '#000' }),
    ).not.toBe(sig)
    expect(sceneSignature(els, { ...base, gridSize: 20 })).not.toBe(sig)
    expect(sceneSignature(els, { ...base, zoom: { value: 2 } })).not.toBe(sig)
  })

  it('keeps only the view settings worth saving', () => {
    expect(
      essentialAppState({
        viewBackgroundColor: '#fff',
        zoom: { value: 1 },
        collaborators: new Map(),
        openMenu: 'canvas',
      }),
    ).toEqual({ viewBackgroundColor: '#fff', zoom: { value: 1 } })
  })

  it('makes plain JSON of the scene', () => {
    const scene = sceneFromExcalidraw(
      [{ id: 'r1', type: 'rectangle' }],
      { scrollX: 3, zoom: { value: 2 } },
      { f1: { id: 'f1' } },
    )
    expect(scene).toEqual({
      elements: [{ id: 'r1', type: 'rectangle' }],
      appState: { scrollX: 3, zoom: { value: 2 } },
      files: { f1: { id: 'f1' } },
    })
  })
})
