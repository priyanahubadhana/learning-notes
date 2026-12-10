import { createContext, useContext } from 'react'

/**
 * What a side panel view needs from the app: which page is open (the route),
 * and how to open a page or scroll to a block on it. The shell provides it.
 */
export interface PanelContextValue {
  /** The open page (a note page or a book), or null on other screens. */
  pageId: string | null
  /** Opens a page; with a block id, scrolls to that block once it shows. */
  openPage: (pageId: string, blockId?: string) => void
}

export const PanelContext = createContext<PanelContextValue>({
  pageId: null,
  openPage: () => undefined,
})

export const usePanelContext = (): PanelContextValue => useContext(PanelContext)
