import { useLiveQuery } from 'dexie-react-hooks'
import { db } from '../../core/db'
import { outlineOf } from '../../links/sidePanelData'
import { usePanelContext } from '../panelContext'
import { PanelList } from './PanelList'

/** Side panel tab: the headings of the open page; a click scrolls to one. */
export default function OutlinePanel() {
  const { pageId, openPage } = usePanelContext()
  const headings = useLiveQuery(
    () => (pageId ? outlineOf(db, pageId) : []),
    [pageId],
  )
  return (
    <PanelList
      empty="sidePanel.outline.empty"
      rows={(headings ?? []).map((h) => ({
        key: h.id,
        label: h.text,
        indent: h.level - 1,
        onClick: () => pageId && openPage(pageId, h.id),
      }))}
    />
  )
}
