import { Suspense } from 'react'
import { t } from '../../i18n/t'
import { usePlugins } from '../../plugins/usePlugins'

/** The thin bar at the foot of the page view; each plugin that is on adds its item. */
export function StatusBar() {
  const items = usePlugins().statusItems()
  if (items.length === 0) return null
  return (
    <div role="status" aria-label={t('status.bar')} className="sh-pagebar">
      {items.map(({ id, pluginId, component: Item }) => (
        <Suspense key={`${pluginId}:${id}`} fallback={null}>
          <Item />
        </Suspense>
      ))}
    </div>
  )
}
