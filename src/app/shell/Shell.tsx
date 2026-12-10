import {
  cloneElement,
  useCallback,
  useMemo,
  useRef,
  useState,
  type CSSProperties,
  type ReactElement,
  type ReactNode,
} from 'react'
import { t } from '../../i18n/t'
import { SidebarResizer } from '../SidebarResizer'
import { BarRoom } from '../../editor/BarRoom'
import type { Space } from '../spaces/spaces'
import { PanelSlot, SideSlot } from './ColumnSlots'
import {
  columnsFor,
  effectiveSidebarWidth,
  isCompact,
  STEPPED_SIDE_W,
  panelLeft,
  rightColumn,
} from './columns'
import { SidePanel } from './SidePanel'
import { StatusBar } from './StatusBar'
import { useLiveQuery } from 'dexie-react-hooks'
import { hiddenPageIds } from '../../core/lock/lockService'
import { unlockedIds } from '../../core/lock/lockState'
import { PanelContext } from '../../plugins/panelContext'
import { sidePanel, useSidePanel } from '../../plugins/sidePanel'
import { usePanelOverlay } from './usePanelOverlay'
import { type GearActions } from './GearMenu'
import { Rail } from './Rail'
import { ShellTopBar } from './ShellTopBar'
import { TabBar } from './TabBar'
import { ToastHost } from './Toast'
import { ViewToggle } from './ViewToggle'
import { modeOf } from './views'
import { useLevel } from '../../settings/level'
import { useDue } from './useDue'
import { useEscape } from './useEscape'
import { useFrameSize } from './useFrameSize'
import './shell.css'
import {
  settingsRegistry,
  showUndoRedoSetting,
} from '../../settings/builtinSettings'

// The Settings row for Undo and Redo exists only with the new frame.
if (!settingsRegistry.get(showUndoRedoSetting.id))
  settingsRegistry.register(showUndoRedoSetting)

/**
 * Everything the frame needs from the app. The app keeps all the state (its
 * routes, saved sidebar width and the rest); the frame only draws it, so
 * there is no second source of truth.
 */
export interface ShellProps {
  space: Space
  spaces: Space[]
  onSelectSpace: (space: Space) => void
  gear: GearActions
  /** Changes whenever the screen changes (closes a sidebar opened over the page). */
  routeKey: string
  title: string | null
  sidebarHidden: boolean
  onToggleSidebar: () => void
  drawerOpen: boolean
  onOpenDrawer: () => void
  onCloseDrawer: () => void
  /** A notebook or book is open, so there is a pages panel to show. */
  hasPanel: boolean
  panelOpen: boolean
  onPanelOpen: (open: boolean) => void
  sidebarWidth: number
  onSidebarWidth: (width: number) => void
  onSearch: () => void
  onPalette?: () => void
  onSlot: (element: HTMLElement | null) => void
  onStackSlot: (element: HTMLElement | null) => void
  /** The open page (note or book) the side panel follows; null on other screens. */
  openPageId?: string | null
  /** Opens a page (and scrolls to a block on it) from the side panel. */
  onOpenPage?: (pageId: string, blockId?: string) => void
  /** A page is the open screen: the bar slot keeps the tool bar's height (BarRoom). */
  pageRoute?: boolean
  /** The sidebar element; the frame sets its `hidden` prop. */
  sidebar: ReactElement<{ hidden?: boolean; onHide?: () => void }>
  /** The pages panel element; the frame sets `docked` and `width`. */
  panel: ReactElement<{ docked?: boolean; width?: number }>
  /** Under the bars: the page area. */
  children: ReactNode
}

function focusMain() {
  const main = document.querySelector<HTMLElement>('[data-page-scroller]')
  if (!main) return
  main.tabIndex = -1
  main.focus()
}

/** SH-01: the new app frame (rail, top bar, sidebar, pages panel, phone tab bar). */
export default function Shell(p: ShellProps) {
  const {
    space,
    routeKey,
    sidebarHidden,
    onToggleSidebar,
    drawerOpen,
    onCloseDrawer,
    hasPanel,
    panelOpen,
    onPanelOpen,
    sidebarWidth,
    onSidebarWidth,
    onSelectSpace,
    onOpenDrawer,
    onSearch,
    onPalette,
    onSlot,
    onStackSlot,
    pageRoute,
    openPageId = null,
    onOpenPage,
    gear,
    spaces,
    title,
    sidebar,
    panel,
    children,
  } = p
  const { width, height } = useFrameSize()
  const level = useLevel()
  const due = useDue(gear.db)
  // The sidebar opened over the page lasts for the screen it was opened on.
  const [overAt, setOverAt] = useState<string | null>(null)
  const sideOver = overAt === routeKey
  const panelShown = hasPanel && panelOpen
  const drawn = effectiveSidebarWidth(sidebarWidth)
  const base = {
    width,
    height,
    sidebarHidden,
    panelOpen: panelShown,
    sidebarWidth: drawn,
  }
  const cols = columnsFor({ ...base, sideOver })
  const side = useSidePanel()
  const right = rightColumn({ ...base, sideOver, rightOpen: side.open })
  const stepped = columnsFor({ ...base, sideOver: false }).steppedAside
  // The page column is narrow (a docked list beside it): the top bar gives up its
  // lesser buttons, like on a phone, and Beginner | Professional sits under it.
  // T4: the list opened beside an upright page is 300 px wide (picture panel 1).
  const shownSide = stepped && sideOver ? STEPPED_SIDE_W : drawn
  const compact = isCompact(cols, width, shownSide, right === 'docked')

  const closeOver = useCallback(() => setOverAt(null), [])
  const closePanel = useCallback(() => onPanelOpen(false), [onPanelOpen])
  // The stepped-aside sidebar the user opened (docked beside the page) closes with Esc.
  useEscape(stepped && sideOver, closeOver)
  useEscape(cols.phone && cols.panel === 'over', closePanel)
  const closeSide = useCallback(() => sidePanel.setOpen(false), [])
  useEscape(right === 'over', closeSide)
  // A locked page that is not unlocked shows nothing in the side panel or the
  // status bar (no headings, links, tags, counts): they get no page at all.
  const unlocked = unlockedIds.useValue()
  const lockedOpen = useLiveQuery(
    async () =>
      openPageId
        ? (await hiddenPageIds(gear.db, [openPageId])).has(openPageId)
        : false,
    [gear.db, openPageId, unlocked],
  )
  // Not known yet counts as locked: nothing flashes before the check is done.
  const shownPageId = lockedOpen === false ? openPageId : null
  const panelValue = useMemo(
    () => ({ pageId: shownPageId, openPage: onOpenPage ?? (() => undefined) }),
    [shownPageId, onOpenPage],
  )
  // Beside the page there was no room to dock the panel: it opens over the page.
  const panelOver = !cols.phone && cols.panel === 'over'
  const panelWrap = useRef<HTMLDivElement | null>(null)
  usePanelOverlay(panelOver, panelWrap, closePanel)

  const toggleSidebar = () =>
    stepped ? setOverAt(sideOver ? null : routeKey) : onToggleSidebar()
  const sidebarOff = stepped ? !sideOver : sidebarHidden

  const nav = {
    spaces,
    current: space,
    onSelect: onSelectSpace,
    due,
    gear,
  }
  const frameStyle: CSSProperties = {
    paddingTop: 'calc(var(--attn-h, 0px) + var(--frame-gap))',
  }

  return (
    <div
      data-app-shell
      data-mode={modeOf(level)}
      data-compact={compact ? '' : undefined}
      className="sh-frame bg-wash"
      style={frameStyle}
    >
      <button type="button" className="sh-skip" onClick={focusMain}>
        {t('shell.skip')}
      </button>
      <div className="sh-row">
        {!cols.phone && <Rail {...nav} />}
        <SideSlot
          cols={cols}
          width={shownSide}
          render={(o) => cloneElement(sidebar, { ...o, onHide: toggleSidebar })}
        />
        {cols.sidebar === 'docked' && (
          // Its own stacking group, so the page's pop-ups (block menus) paint above it.
          <div className="sh-resizewrap">
            <SidebarResizer width={drawn} onChange={onSidebarWidth} />
          </div>
        )}
        <PanelSlot
          cols={cols}
          wrapRef={panelWrap}
          // Over the page it covers the docked sidebar, never the page (its ✕ and bars stay reachable).
          left={panelLeft(stepped && sideOver ? shownSide : null)}
          render={(o) => cloneElement(panel, o)}
        />
        <div className="sh-main">
          {/* One glass layer for the top bar and the tool bar (blur budget).
              It is a sibling behind the bars, so a floating bar inside is
              never trapped by a backdrop filter on the wrapper. */}
          <div
            data-frame-bars
            className="relative shrink-0 rounded-[var(--r-lg)]"
          >
            <div
              aria-hidden
              className="glass pointer-events-none absolute inset-0 rounded-[inherit] phone:rounded-none phone:border-x-0 phone:border-t-0 phone:shadow-none"
            />
            <ShellTopBar
              space={space}
              title={title}
              sidebarHidden={sidebarOff}
              steppedAside={stepped}
              drawerOpen={drawerOpen}
              onOpenDrawer={onOpenDrawer}
              onToggleSidebar={toggleSidebar}
              panel={
                hasPanel
                  ? { open: panelOpen, onToggle: () => onPanelOpen(!panelOpen) }
                  : undefined
              }
              onSelectSpace={onSelectSpace}
              onSearch={onSearch}
              onPalette={onPalette}
              side={{ open: side.open, onToggle: sidePanel.toggle }}
              onSlot={onSlot}
            />
            <div
              ref={onStackSlot}
              data-chrome
              data-bar-slot
              className="relative pb-1 empty:p-0"
            >
              <BarRoom pageRoute={!!pageRoute} />
            </div>
          </div>
          {(cols.phone || compact) && (
            <div className="sh-viewrow">
              <ViewToggle />
            </div>
          )}
          {children}
          {pageRoute && shownPageId && (
            <PanelContext value={panelValue}>
              <StatusBar />
            </PanelContext>
          )}
        </div>
        {right !== 'hidden' && (
          <div id="side-panel" className="sh-sidepanel" data-state={right}>
            <PanelContext value={panelValue}>
              <SidePanel onClose={closeSide} />
            </PanelContext>
          </div>
        )}
        {cols.phone && drawerOpen && (
          // A second way to close the drawer for fingers; the sidebar's own
          // button is the one for keyboards and screen readers.
          <button
            type="button"
            aria-hidden
            tabIndex={-1}
            className="sh-scrim sh-scrim-phone"
            onClick={onCloseDrawer}
          />
        )}
      </div>
      {cols.phone && <TabBar {...nav} />}
      {/* SH-12: the one toast of the app (App routes its messages here while the frame is on). */}
      <ToastHost />
    </div>
  )
}
