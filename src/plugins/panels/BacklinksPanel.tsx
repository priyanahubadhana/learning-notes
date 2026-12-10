import { useLiveQuery } from 'dexie-react-hooks'
import { db } from '../../core/db'
import { getBacklinks } from '../../links/linkService'
import { t } from '../../i18n/t'
import { usePanelContext } from '../panelContext'
import { PanelList } from './PanelList'

/** Side panel tab: the pages that link to the open page (the same list as "Linked from"). */
export default function BacklinksPanel() {
  const { pageId, openPage } = usePanelContext()
  const backlinks = useLiveQuery(
    () => (pageId ? getBacklinks(db, pageId, 50) : null),
    [pageId],
  )
  return (
    <PanelList
      empty="sidePanel.backlinks.empty"
      rows={(backlinks?.items ?? []).map((b) => ({
        key: b.blockId,
        label: b.pageTitle || t('review.untitled'),
        sub: `${b.before}${b.link}${b.after}`,
        onClick: () => openPage(b.pageId, b.blockId),
      }))}
    />
  )
}
