import { useLiveQuery } from 'dexie-react-hooks'
import { db } from '../../core/db'
import { outgoingLinks } from '../../links/sidePanelData'
import { t } from '../../i18n/t'
import { usePanelContext } from '../panelContext'
import { PanelList } from './PanelList'

/** Side panel tab: the pages the open page links to. */
export default function OutgoingPanel() {
  const { pageId, openPage } = usePanelContext()
  const links = useLiveQuery(
    () => (pageId ? outgoingLinks(db, pageId) : []),
    [pageId],
  )
  return (
    <PanelList
      empty="sidePanel.outgoing.empty"
      rows={(links ?? []).map((l) => ({
        key: l.pageId,
        label: l.title || t('review.untitled'),
        onClick: () => openPage(l.pageId),
      }))}
    />
  )
}
