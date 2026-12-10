import type { ReactNode } from 'react'
import { t, type MessageKey } from '../../i18n/t'
import { usePanelContext } from '../panelContext'

/** The look every side panel view shares: a list of 44 px buttons, or one calm line. */
export function PanelList({
  rows,
  empty,
}: {
  rows: readonly {
    key: string
    label: ReactNode
    onClick: () => void
    sub?: ReactNode
    indent?: number
  }[]
  empty: MessageKey
}) {
  const { pageId } = usePanelContext()
  if (!pageId) return <p className="sp-empty">{t('sidePanel.noPage')}</p>
  if (rows.length === 0) return <p className="sp-empty">{t(empty)}</p>
  return (
    <ul className="sp-list">
      {rows.map((r) => (
        <li key={r.key}>
          <button
            type="button"
            className="sp-item"
            style={
              r.indent ? { paddingInlineStart: 12 + r.indent * 14 } : undefined
            }
            onClick={r.onClick}
          >
            <span className="sp-item-title">{r.label}</span>
            {r.sub && <span className="sp-item-sub">{r.sub}</span>}
          </button>
        </li>
      ))}
    </ul>
  )
}
