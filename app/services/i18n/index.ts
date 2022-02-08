import { useCallback } from 'react'
import i18n from 'i18n-js'
import { getLocales } from 'react-native-localize'

import find from 'lodash/find'
import has from 'lodash/has'
import map from 'lodash/map'
import memoize from 'lodash/memoize'

import en from './languages/en.json'
import fr from './languages/fr.json'

const LOCALE = 'en'
const TRANSLATIONS = { en, fr }

type Locale = string
type JSONPath = string

const t = memoize(
  (key, config?) => i18n.t(key, config),
  (key, config?) => (config ? key + JSON.stringify(config) : key),
)

export function isLocaleSupported(locale: Locale) {
  return has(TRANSLATIONS, locale.toLowerCase())
}

export function getLocale() {
  return find(map(getLocales(), 'languageCode'), isLocaleSupported) || LOCALE
}

export function setLocale(locale: Locale) {
  if (isLocaleSupported(locale)) {
    i18n.locale = locale
    t.cache.clear?.()
  }
}

export function setup(locale) {
  // NOTE: Clear translation cache
  t.cache.clear?.()

  // NOTE: Set i18n-js config
  i18n.locale = locale
  i18n.translations = TRANSLATIONS
  i18n.missingTranslation = (key) => `![${key}]`
}

export function useScopedI18n(path: JSONPath) {
  return useCallback((subPath, config?) => t(`${path}.${subPath}`, config), [path])
}

export default t
