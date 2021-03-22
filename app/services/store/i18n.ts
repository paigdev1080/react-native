import { StoreonModule } from 'storeon'

import { getLocale } from 'services/i18n'
import Shared from 'services/shared'

export const I18N_STATE_KEY = 'i18n'

export interface I18nState {
  [I18N_STATE_KEY]: I18nSubState
}

export interface I18nEvents {
  'i18n/set': string
}

interface I18nSubState {
  locale: string
}

const INITIAL_STATE: I18nSubState = {
  locale: getLocale(),
}

const i18nModule: StoreonModule<I18nState, I18nEvents> = (store) => {
  store.on('@init', () => ({
    [I18N_STATE_KEY]: INITIAL_STATE,
  }))
  store.on('i18n/set', (state, locale) => ({
    [I18N_STATE_KEY]: { locale },
  }))
}

export default i18nModule

export function selectState(): I18nSubState {
  return Shared.getStore().get()[I18N_STATE_KEY]
}

export function selectLocale() {
  return selectState().locale
}
