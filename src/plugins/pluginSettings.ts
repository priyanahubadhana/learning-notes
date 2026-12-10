import { settingsRegistry } from '../settings/builtinSettings'

/** Settings › Plugins: the whole page is PluginsSection (a list of switches). */
settingsRegistry.registerCategory({
  id: 'plugins',
  labelKey: 'settings.category.plugins',
  descriptionKey: 'settings.category.plugins.hint',
  order: 95,
})
