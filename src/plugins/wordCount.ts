export interface TextCount {
  words: number
  characters: number
}

/**
 * Words and characters of a page's text (blocks joined by line breaks).
 *
 * Rule: a word is what `Intl.Segmenter` (word granularity) calls word-like, so
 * Chinese, Japanese and Hindi count by word and punctuation never counts.
 * Where the Segmenter is missing, a word is a run of non-space characters.
 * Characters are Unicode code points (an emoji is one), spaces included, line
 * breaks left out.
 */
export function countText(text: string): TextCount {
  const characters = [...text.replace(/[\r\n]+/g, '')].length
  if (typeof Intl !== 'undefined' && 'Segmenter' in Intl) {
    let words = 0
    const seg = new Intl.Segmenter(undefined, { granularity: 'word' })
    for (const s of seg.segment(text)) if (s.isWordLike) words++
    return { words, characters }
  }
  const trimmed = text.trim()
  return { words: trimmed ? trimmed.split(/\s+/).length : 0, characters }
}
