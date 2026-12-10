import { useSyncExternalStore } from 'react'
import { pluginRegistry, type PluginRegistry } from './registry'

/**
 * Re-renders the caller whenever a plugin is added or switched, and returns
 * the registry to read from (`commands()`, `panelViews()`, `isEnabled()`...).
 */
export function usePlugins(registry: PluginRegistry = pluginRegistry) {
  useSyncExternalStore(registry.subscribe, registry.version)
  return registry
}
