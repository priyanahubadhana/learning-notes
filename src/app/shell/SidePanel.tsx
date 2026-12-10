import { Suspense, useRef, type KeyboardEvent } from 'react'
import { t } from '../../i18n/t'
import { usePlugins } from '../../plugins/usePlugins'
import { sidePanel, useSidePanel } from '../../plugins/sidePanel'
import { ShellIcon } from './shellIcons'

/**
 * The right side panel: one tab per plugin that is on and has a panel view
 * (Backlinks, Outgoing links, Outline...). The chosen tab is remembered.
 * Tabs follow the ARIA pattern: Left and Right (or Up and Down) move between
 * them, Home and End jump.
 */
export function SidePanel({ onClose }: { onClose: () => void }) {
  const views = usePlugins().panelViews()
  const { tab } = useSidePanel()
  const tabs = useRef<(HTMLButtonElement | null)[]>([])
  const at = Math.max(
    0,
    views.findIndex((v) => v.pluginId === tab),
  )
  const active = views[at]

  const choose = (i: number) => {
    const next = views[(i + views.length) % views.length]
    sidePanel.setTab(next.pluginId)
    tabs.current[(i + views.length) % views.length]?.focus()
  }
  const onKeyDown = (e: KeyboardEvent) => {
    const step: Record<string, number> = {
      ArrowRight: 1,
      ArrowDown: 1,
      ArrowLeft: -1,
      ArrowUp: -1,
    }
    if (e.key in step) choose(at + step[e.key])
    else if (e.key === 'Home') choose(0)
    else if (e.key === 'End') choose(views.length - 1)
    else return
    e.preventDefault()
  }

  const View = active?.component
  return (
    <aside
      aria-label={t('sidePanel.title')}
      data-testid="side-panel"
      className="sp"
    >
      <div className="sp-head">
        {views.length > 0 ? (
          <div
            role="tablist"
            aria-label={t('sidePanel.tabs')}
            className="sp-tabs"
            onKeyDown={onKeyDown}
          >
            {views.map((v, i) => (
              <button
                key={v.pluginId}
                ref={(el) => void (tabs.current[i] = el)}
                type="button"
                role="tab"
                id={`sp-tab-${v.pluginId}`}
                aria-selected={i === at}
                aria-controls="sp-view"
                tabIndex={i === at ? 0 : -1}
                className="sp-tab"
                onClick={() => sidePanel.setTab(v.pluginId)}
              >
                {t(v.titleKey)}
              </button>
            ))}
          </div>
        ) : (
          <span className="sp-tabs" />
        )}
        <button
          type="button"
          className="sh-tb sp-close"
          aria-label={t('sidePanel.close')}
          onClick={onClose}
        >
          <ShellIcon name="close" size={20} />
        </button>
      </div>
      <div
        id="sp-view"
        role="tabpanel"
        aria-labelledby={active ? `sp-tab-${active.pluginId}` : undefined}
        className="sp-body"
      >
        {View ? (
          <Suspense fallback={null}>
            <View />
          </Suspense>
        ) : (
          <p className="sp-empty">{t('sidePanel.noViews')}</p>
        )}
      </div>
    </aside>
  )
}
