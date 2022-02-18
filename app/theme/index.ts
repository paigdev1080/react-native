import DarkTheme from './dark'
import MainTheme from './main'

enum ThemeID {
  Main = 'main',
  Dark = 'dark',
}

const THEMES: Record<ThemeID, any> = {
  [ThemeID.Main]: MainTheme,
  [ThemeID.Dark]: DarkTheme,
}

export { ThemeID, THEMES }
