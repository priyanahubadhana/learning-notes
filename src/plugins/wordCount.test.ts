import { describe, expect, it, vi } from 'vitest'
import { countText } from './wordCount'

describe('countText', () => {
  it('counts words split by spaces and line breaks', () => {
    expect(countText('one two  three\nfour').words).toBe(4)
  })
  it('is zero for empty or blank text', () => {
    expect(countText('')).toEqual({ words: 0, characters: 0 })
    expect(countText('  \n ').words).toBe(0)
  })
  it('counts characters with spaces, not line breaks', () => {
    expect(countText('ab cd\nef').characters).toBe(7)
  })
  it('does not count punctuation as words', () => {
    expect(countText('Hello, world! (yes)').words).toBe(3)
  })
  it('counts CJK and Hindi by word, not as one long word', () => {
    expect(countText('私は学生です').words).toBeGreaterThan(1)
    expect(countText('मैं घर जा रहा हूँ').words).toBe(5)
  })
  it('counts an emoji as one character', () => {
    expect(countText('a😀').characters).toBe(2)
  })
  it('falls back to splitting on spaces without Intl.Segmenter', () => {
    const copy = { ...Intl } as Record<string, unknown>
    delete copy.Segmenter
    vi.stubGlobal('Intl', copy)
    expect(countText('one two\nthree').words).toBe(3)
    vi.unstubAllGlobals()
  })
})
