import { useLiveQuery } from 'dexie-react-hooks'
import { t } from '../../i18n/t'
import { loadTagCounts, openTagView } from '../../tagpane/tagPaneService'

/** Side panel tab: every tag with its page count, most used first; a click opens the tag view. */
export default function TagsPanel() {
  const rows = useLiveQuery(() => loadTagCounts(), [])
  if (rows && rows.length === 0) {
    return <p className="sp-empty">{t('sidePanel.tags.empty')}</p>
  }
  return (
    <ul className="sp-list" data-testid="tags-panel">
      {(rows ?? []).map((r) => (
        <li key={r.tagId}>
          <button
            type="button"
            className="sp-item"
            onClick={() => openTagView(r.tagId)}
          >
            <span className="sp-item-title">{r.name}</span>
            <span className="sp-item-sub">{r.count}</span>
          </button>
        </li>
      ))}
    </ul>
  )
}
