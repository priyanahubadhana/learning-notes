import { isDarkTheme, type Theme } from '../theme'

/** One tap flips Day and Night; from Sepia it goes to Night (spec 2); from Graphite (dark) it goes to Day. */
export const flipTheme = (theme: Theme): Theme =>
  isDarkTheme(theme) ? 'day' : 'night'

/** Sun when the screen is dark, moon when it is light. */
export const themeIcon = (theme: Theme): 'sun' | 'moon' =>
  isDarkTheme(theme) ? 'sun' : 'moon'
