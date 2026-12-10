import { useLiveQuery } from 'dexie-react-hooks'
import { db } from '../../core/db'
import { getBacklinks } from '../../links/linkService'
import { t } from '../../i18n/t'
import { usePanelContext } from '../panelContext'
import { sidePanel } from '../sidePanel'

/** Status bar item: "N backlinks"; a click opens the side panel on the Backlinks tab. */
export default function BacklinksItem() {
  const { pageId } = usePanelContext()
  const total = useLiveQuery(
    () => (pageId ? getBacklinks(db, pageId, 1).then((b) => b.total) : 0),
    [pageId],
  )
  return (
    <button
      type="button"
      className="sh-pagebar-btn"
      onClick={() => {
        sidePanel.setTab('backlinks')
        sidePanel.setOpen(true)
      }}
    >
      {t('status.backlinks', { count: total ?? 0 })}
    </button>
  )
}
