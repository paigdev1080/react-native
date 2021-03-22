import AsyncStorage from '@react-native-community/async-storage'
import { persistState } from '@storeon/localstorage'
import { createStoreon, StoreonStore } from 'storeon'

import Shared from 'services/shared'

import i18nModule, { I18N_STATE_KEY, I18nEvents, I18nState } from './i18n'
import sessionModule, { SESSION_STATE_KEY, SessionEvents, SessionState } from './session'
import themeModule, { THEME_STATE_KEY, ThemeEvents, ThemeState } from './theme'

type State = I18nState & ThemeState & SessionState
type Events = I18nEvents & ThemeEvents & SessionEvents

export type Store = StoreonStore<State, Events>

export default function createStore(): Store {
  const store = createStoreon<State, Events>([
    i18nModule,
    sessionModule,
    themeModule,
    persistState([I18N_STATE_KEY, SESSION_STATE_KEY, THEME_STATE_KEY], {
      storage: AsyncStorage,
    }),
  ])

  Shared.setStore(store)

  return store
}
