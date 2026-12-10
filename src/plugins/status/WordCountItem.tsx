import { useEffect, useState } from 'react'
import { useLiveQuery } from 'dexie-react-hooks'
import { db } from '../../core/db'
import { pageFullText } from '../../app/pageText'
import { t } from '../../i18n/t'
import { usePanelContext } from '../panelContext'
import { countText } from '../wordCount'

/** Status bar item: words and characters of the open page, updated ~300 ms after typing stops. */
export default function WordCountItem() {
  const { pageId } = usePanelContext()
  const text = useLiveQuery(
    () => (pageId ? pageFullText(db, pageId) : ''),
    [pageId],
  )
  const [shown, setShown] = useState('')
  useEffect(() => {
    const id = setTimeout(() => setShown(text ?? ''), 300)
    return () => clearTimeout(id)
  }, [text])
  const { words, characters } = countText(shown)
  return (
    <span data-testid="word-count">
      {t('status.wordsAndCharacters', {
        words: t('status.words', { count: words }),
        characters: t('status.characters', { count: characters }),
      })}
    </span>
  )
}
