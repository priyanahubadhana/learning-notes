import { db as appDb, type LearningNotesDB } from '../core/db'
import { routeToHash } from '../app/router'
import { sidePanel } from '../plugins/sidePanel'
import { countTags, type TagCount } from './tagCounts'

/** The plugin id: also the side panel tab id. */
export const TAGS_PLUGIN_ID = 'tags'

/** Every tag with its page count, read from the database. The panel reads through here. */
export async function loadTagCounts(
  database: LearningNotesDB = appDb,
): Promise<TagCount[]> {
  const [tags, pages, blockTags] = await Promise.all([
    database.tags.toArray(),
    database.pages.toArray(),
    database.blockTags.toArray(),
  ])
  return countTags(tags, pages, blockTags)
}

/** The address of the Search screen filtered to one tag (the app's tag view). */
export function tagViewHash(tagId: string): string {
  return routeToHash({
    kind: 'search',
    query: { text: '', type: 'all', filters: { tagId } },
  })
}

/** Opens the app's tag view for a tag. */
export function openTagView(tagId: string): void {
  location.hash = tagViewHash(tagId)
}

/** Opens the side panel on the Tags tab (the "Show tags" command). */
export function showTags(): void {
  sidePanel.setTab(TAGS_PLUGIN_ID)
  sidePanel.setOpen(true)
}
