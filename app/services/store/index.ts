import AsyncStorage from '@react-native-async-storage/async-storage'
import { persistState } from '@storeon/localstorage'
import { createStoreon, StoreonStore } from 'storeon'

import Shared from 'services/shared'

import i18nModule, { I18N_STATE_KEY, I18nEvents, I18nState } from './i18n'
import sessionModule, { SESSION_STATE_KEY, SessionEvents, SessionState } from './session'
import { Events as UIEvents, KEY as UI_KEY, module as uiModule, State as UIState } from './ui'
import userInfoModule, { USER_INFO_STATE_KEY, UserInfoEvents, UserInfoState } from './userInfo'

type State = I18nState & UIState & SessionState & UserInfoState
type Events = I18nEvents & UIEvents & SessionEvents & UserInfoEvents

export type Store = StoreonStore<State, Events>

export default function createStore(): Store {
  const store = createStoreon<State, Events>([
    i18nModule,
    sessionModule,
    uiModule,
    userInfoModule,
    persistState([I18N_STATE_KEY, SESSION_STATE_KEY, UI_KEY, USER_INFO_STATE_KEY], {
      storage: AsyncStorage,
    }),
  ])

  Shared.setStore(store)

  return store
}
