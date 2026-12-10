import { lazy, Suspense, useContext, useEffect, useState } from 'react'
import { useLiveQuery } from 'dexie-react-hooks'
import { AppUiContext } from '../app/appUi'
import { Dialog } from '../app/shell/Dialog'
import { ThemeContext } from '../app/themeContext'
import type { LearningNotesDB } from '../core/db'
import type { Board } from '../core/types'
import { t } from '../i18n/t'
import { boardHash, newBoardAndOpen } from './boardActions'
import {
  deleteBoard,
  getBoard,
  listBoards,
  renameBoard,
  restoreBoard,
  saveBoardScene,
} from './boardService'

// The drawing library loads only when a board is opened.
const BoardCanvas = lazy(() => import('./BoardCanvas'))

const BTN =
  'inline-flex min-h-9 any-pointer-coarse:min-h-11 items-center rounded-lg px-3 text-sm hover:bg-hover'

/** The Boards list (#/board) or one board (#/board/<id>). */
export function BoardScreen({ db, id }: { db: LearningNotesDB; id?: string }) {
  return id ? <OneBoard key={id} db={db} id={id} /> : <BoardList db={db} />
}

function BoardList({ db }: { db: LearningNotesDB }) {
  const boards = useLiveQuery(() => listBoards(db), [db])
  const { toast } = useContext(AppUiContext)
  const [asking, setAsking] = useState<Board | null>(null)
  const confirmDelete = () => {
    const b = asking
    setAsking(null)
    if (!b) return
    void deleteBoard(db, b.id).then(() =>
      toast(t('boards.deleted'), {
        label: t('boards.undo'),
        icon: 'undo',
        onSelect: () => void restoreBoard(db, b.id),
      }),
    )
  }
  return (
    <div className="mx-auto w-full max-w-2xl p-4" data-testid="board-list">
      <div className="mb-3 flex items-center gap-2">
        <h1 className="me-auto text-lg font-semibold">{t('boards.title')}</h1>
        <button
          type="button"
          data-testid="board-new"
          className={`${BTN} bg-accent-soft font-medium`}
          onClick={() => void newBoardAndOpen()}
        >
          {t('boards.new')}
        </button>
      </div>
      {boards && boards.length === 0 && (
        <p className="text-muted">{t('boards.empty')}</p>
      )}
      <ul className="flex flex-col gap-1">
        {boards?.map((b) => (
          <li key={b.id} className="flex items-center gap-1">
            <a
              href={boardHash(b.id)}
              aria-label={t('boards.open', { name: b.title })}
              className={`${BTN} flex-1`}
            >
              {b.title}
            </a>
            <button
              type="button"
              aria-label={t('boards.delete')}
              className={`${BTN} text-muted`}
              onClick={() => setAsking(b)}
            >
              ✕
            </button>
          </li>
        ))}
      </ul>
      {asking && (
        <Dialog
          title={t('boards.delete.title')}
          confirmLabel={t('boards.delete.yes')}
          destructive
          onConfirm={confirmDelete}
          onCancel={() => setAsking(null)}
        >
          {asking.title}
        </Dialog>
      )}
    </div>
  )
}

function OneBoard({ db, id }: { db: LearningNotesDB; id: string }) {
  const theme = useContext(ThemeContext)
  const [board, setBoard] = useState<Board | null | undefined>(undefined)
  const [title, setTitle] = useState('')
  useEffect(() => {
    let alive = true
    void getBoard(db, id).then((b) => {
      if (!alive) return
      setBoard(b ?? null)
      setTitle(b?.title ?? '')
    })
    return () => {
      alive = false
    }
  }, [db, id])

  if (board === undefined) {
    return <p className="p-4 text-muted">{t('boards.loading')}</p>
  }
  if (board === null) {
    return (
      <p className="p-4 text-muted">
        {t('boards.missing')}{' '}
        <a href={boardHash()} className="underline">
          {t('boards.back')}
        </a>
      </p>
    )
  }
  const commit = () => {
    void renameBoard(db, id, title).then(async () => {
      setTitle((await getBoard(db, id))?.title ?? board.title)
    })
  }
  return (
    <div className="flex h-full min-h-0 flex-col" data-testid="board-screen">
      <div className="flex items-center gap-2 px-3 py-1">
        <a href={boardHash()} className={`${BTN} text-muted`}>
          {t('boards.back')}
        </a>
        <input
          aria-label={t('boards.rename')}
          data-testid="board-title"
          className="min-h-9 any-pointer-coarse:min-h-11 min-w-0 flex-1 rounded-lg bg-transparent px-2 text-base font-semibold hover:bg-hover focus:bg-hover"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          onBlur={commit}
          onKeyDown={(e) => {
            if (e.key === 'Enter') e.currentTarget.blur()
          }}
        />
      </div>
      <div
        className="min-h-0 flex-1"
        style={{ height: 'calc(100dvh - 10rem)', minHeight: 360 }}
        data-testid="board-canvas"
      >
        <Suspense
          fallback={<p className="p-4 text-muted">{t('boards.loading')}</p>}
        >
          <BoardCanvas
            board={board}
            theme={theme}
            onSave={(scene) => void saveBoardScene(db, id, scene)}
          />
        </Suspense>
      </div>
    </div>
  )
}
