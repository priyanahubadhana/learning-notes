import { t } from '../i18n/t'
import { OnOff } from '../design/parts/OnOff'
import { usePlugins } from './usePlugins'
import './PluginsSection.css'

/** Settings › Plugins: each built-in plugin with its name, text and switch. */
export function PluginsSection() {
  const registry = usePlugins()
  return (
    <ul className="plugins-list" data-testid="plugins-section">
      {registry.plugins().map((p) => (
        <li key={p.id} className="plugins-row" data-plugin-id={p.id}>
          <div className="plugins-text">
            <span id={`plugin-${p.id}-name`} className="plugins-name">
              {t(p.nameKey)}
            </span>
            <span id={`plugin-${p.id}-desc`} className="plugins-desc">
              {t(p.descriptionKey)}
            </span>
          </div>
          <OnOff
            checked={registry.isEnabled(p.id)}
            onChange={(on) => registry.setEnabled(p.id, on)}
            label={t(p.nameKey)}
            describedBy={`plugin-${p.id}-desc`}
            testId={`plugin-switch-${p.id}`}
          />
        </li>
      ))}
    </ul>
  )
}
