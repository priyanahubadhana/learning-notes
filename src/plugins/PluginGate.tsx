import type { ReactNode } from 'react'
import { routeToHash } from '../app/router'
import { t } from '../i18n/t'
import { usePlugins } from './usePlugins'

/**
 * Shows `children` while the plugin is on; otherwise a calm note with the way
 * to switch it on. A plugin that is off leaves no screen behind, also when
 * its address is typed or bookmarked.
 */
export function PluginGate({
  pluginId,
  children,
}: {
  pluginId: string
  children: ReactNode
}) {
  if (usePlugins().isEnabled(pluginId)) return <>{children}</>
  return (
    <div
      data-testid="plugin-off"
      className="mx-auto flex max-w-md flex-col items-center gap-2 p-6 text-center"
    >
      <p className="text-base font-medium">{t('plugins.off.title')}</p>
      <a
        href={routeToHash({ kind: 'settings', parts: ['plugins'] })}
        className="inline-flex min-h-9 any-pointer-coarse:min-h-11 items-center rounded-lg px-3 text-sm text-muted underline hover:bg-hover"
      >
        {t('plugins.off.action')}
      </a>
    </div>
  )
}
