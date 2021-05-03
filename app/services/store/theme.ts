import { useColorSchemeContext } from 'react-native-dynamic'
import { StoreonModule } from 'storeon'
import { useStoreon } from 'storeon/react'
import themes, { Theme } from 'themes'

import { ThemeAppearance } from 'constants/theme'

import Shared from 'services/shared'
import { getModeForAppearance, getThemeForMode } from 'services/theme'

export const THEME_STATE_KEY = 'theme'

export interface ThemeState {
  [THEME_STATE_KEY]: ThemeSubState
}

export interface ThemeEvents {
  'theme/set': Theme
  'theme/setAppearance': ThemeAppearance
}

interface ThemeSubState {
  id: Theme
  appearance: ThemeAppearance
}

const INITIAL_STATE: ThemeSubState = {
  id: 'main',
  appearance: ThemeAppearance.Light,
}

const themeModule: StoreonModule<ThemeState, ThemeEvents> = (store) => {
  store.on('@init', () => ({
    [THEME_STATE_KEY]: INITIAL_STATE,
  }))
  store.on('theme/set', (state, id) => ({
    [THEME_STATE_KEY]: {
      ...state[THEME_STATE_KEY],
      id,
    },
  }))
  store.on('theme/setAppearance', (state, appearance) => ({
    [THEME_STATE_KEY]: {
      ...state[THEME_STATE_KEY],
      appearance,
    },
  }))
}

export default themeModule

export function set(id: Theme) {
  Shared.getStore().dispatch('theme/set', id)
}

export function setAppearance(appearance: ThemeAppearance) {
  Shared.getStore().dispatch('theme/setAppearance', appearance)
}

export function selectState(): ThemeSubState {
  return Shared.getStore().get()[THEME_STATE_KEY]
}

export function useAppearance() {
  const { [THEME_STATE_KEY]: state }: ThemeState = useStoreon(THEME_STATE_KEY)
  return state.appearance
}

export function useTheme() {
  const { [THEME_STATE_KEY]: state }: ThemeState = useStoreon(THEME_STATE_KEY)
  const { appearance } = state
  const systemMode = useColorSchemeContext()
  const mode = appearance ? getModeForAppearance(appearance, systemMode) : systemMode
  const theme = getThemeForMode(themes[state.id], mode)
  const darkMode = mode === 'dark'

  return { theme, darkMode, appearance }
}
