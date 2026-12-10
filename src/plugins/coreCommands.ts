import type { MessageKey } from '../i18n/t'
import { getAppActions } from '../app/tools/toolRuntime'
import type { PluginCommand } from './registry'
import { isOn } from '../app/flags'
import { sidePanel } from './sidePanel'

/**
 * Commands of the app itself. They are not a plugin: they have no switch, so
 * the palette is never empty. They act through the app's registered actions.
 */
export const CORE_COMMANDS: readonly PluginCommand[] = [
  {
    id: 'core.settings',
    nameKey: 'palette.cmd.settings' satisfies MessageKey,
    run: () => getAppActions()?.openSettings(),
  },
  {
    id: 'core.theme',
    nameKey: 'palette.cmd.theme' satisfies MessageKey,
    run: () => getAppActions()?.cycleTheme(),
  },
  {
    id: 'core.sidePanel',
    nameKey: 'palette.cmd.sidePanel' satisfies MessageKey,
    // The side panel lives in the new shell; without it the command does nothing.
    when: () => isOn('foundation.shell'),
    run: () => sidePanel.toggle(),
  },
]
