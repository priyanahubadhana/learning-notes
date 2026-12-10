import { CORE_COMMANDS } from './coreCommands'
import type { PluginCommand, PluginRegistry } from './registry'

/** What the palette lists: the core commands, then those of plugins that are on. */
export function paletteCommands(registry: PluginRegistry): PluginCommand[] {
  return [...CORE_COMMANDS, ...registry.commands()].filter(
    (c) => c.when?.() ?? true,
  )
}
