import { useId, useState, type KeyboardEvent } from 'react'
import { Dialog } from '../app/shell/Dialog'
import { useKeyName } from '../app/keyNames'
import { t } from '../i18n/t'
import { filterCommands } from './commandFilter'
import { paletteCommands } from './paletteCommands'
import { usePlugins } from './usePlugins'
import './CommandPalette.css'

/**
 * Ctrl/Cmd+P: every command of the app and of the plugins that are on.
 * Type to filter, Up and Down to move, Enter runs, Esc closes.
 */
export function CommandPalette({ onClose }: { onClose: () => void }) {
  const registry = usePlugins()
  const keyName = useKeyName()
  const listId = useId()
  const [query, setQuery] = useState('')
  const [at, setAt] = useState(0)
  const rows = filterCommands(
    paletteCommands(registry).map((c) => ({ ...c, name: t(c.nameKey) })),
    query,
  )
  const active = Math.min(at, rows.length - 1)

  const run = () => {
    const row = rows[active]
    if (!row) return
    onClose()
    row.run()
  }
  const onKeyDown = (e: KeyboardEvent<HTMLDivElement>) => {
    if (e.key === 'ArrowDown' || e.key === 'ArrowUp') {
      e.preventDefault()
      if (rows.length === 0) return
      const step = e.key === 'ArrowDown' ? 1 : -1
      setAt((active + step + rows.length) % rows.length)
    }
  }

  return (
    <Dialog
      title={t('palette.title')}
      confirmLabel={t('palette.run')}
      confirmDisabled={rows.length === 0}
      onConfirm={run}
      onCancel={onClose}
      id="command-palette"
    >
      <div className="cp" onKeyDown={onKeyDown}>
        <input
          data-autofocus=""
          type="text"
          className="cp-input"
          role="combobox"
          aria-expanded="true"
          aria-controls={listId}
          aria-activedescendant={
            rows[active] ? `${listId}-${rows[active].id}` : undefined
          }
          aria-label={t('palette.placeholder')}
          placeholder={t('palette.placeholder')}
          value={query}
          onChange={(e) => {
            setQuery(e.target.value)
            setAt(0)
          }}
          data-testid="palette-input"
        />
        <ul id={listId} role="listbox" className="cp-list">
          {rows.map((row, i) => (
            <li
              key={row.id}
              id={`${listId}-${row.id}`}
              role="option"
              aria-selected={i === active}
              className="cp-row"
              data-active={i === active ? '' : undefined}
              onClick={() => {
                setAt(i)
                onClose()
                row.run()
              }}
            >
              <span>{row.name}</span>
              {row.key && <kbd>{keyName(row.key)}</kbd>}
            </li>
          ))}
        </ul>
        {rows.length === 0 && <p className="cp-empty">{t('palette.empty')}</p>}
      </div>
    </Dialog>
  )
}
