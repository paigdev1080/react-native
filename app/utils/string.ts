import 'react-native-get-random-values'

import faker from 'faker'
import linkify from 'linkify-it'
import { formatPhoneNumberIntl } from 'react-phone-number-input'
import stringReplace from 'react-string-replace'
import { v4 } from 'uuid'

import compact from 'lodash/compact'
import join from 'lodash/join'
import map from 'lodash/map'
import slice from 'lodash/slice'
import split from 'lodash/split'
import startsWith from 'lodash/startsWith'
import toLower from 'lodash/toLower'
import toUpper from 'lodash/toUpper'
import trim from 'lodash/trim'

function fixUrl(url?: string) {
  if (!url) return undefined

  if (!startsWith(url, 'http')) {
    return `https://${url}`
  }

  return url.replace(/^http:/, 'https:')
}

const formatPhoneNumber = (phoneNumber: string) => {
  const processedPhoneNumber = startsWith(phoneNumber, '+') ? phoneNumber : `+${phoneNumber}`
  return formatPhoneNumberIntl(processedPhoneNumber)
}

function getFirstLink(text?: string): string | undefined {
  return text ? linkify().match(text)?.[0]?.url : undefined
}

function makeAcronym(value = '', limit = 3) {
  return slice(
    join(
      map(compact(split(value, ' ')), (item) => item[0].toUpperCase()),
      '',
    ),
    0,
    limit,
  )
}

const stringToColor = (value: string) => {
  let hash = 0

  for (let i = 0; i < value.length; i++) {
    hash = value.charCodeAt(i) + ((hash << 5) - hash)
  }

  let color = '#'
  for (let i = 0; i < 3; i++) {
    const nextValue = (hash >> (i * 8)) & 0xff
    color += `00${nextValue.toString(16)}`.substr(-2)
  }

  return color
}

const noSpaces = (value: string) => value.replace(/\s+/g, '')

const singleSpaces = (value: string) => value.replace(/  +/g, ' ')

const sanitize = (value: string) => trim(singleSpaces(value))

const replaceWithComponent = (str, replacer, matcher = /\$\[(.+)\]/g) =>
  stringReplace(str, matcher, replacer)

const uuidv4 = () => v4()

const clean = (value: string) => trim(value.replace(/\n\s*\n/g, '\n\n'))

function randomWords(count = 10) {
  let i = 0
  const result = new Set<string>()

  do {
    const word = faker.random.word()
    // NOTE: exclude existing words, words with dashes and numbers
    // and all upper case words (i.e abbreviations)
    if (!result.has(word) && !/[0-9-]+/.test(word) && word !== toUpper(word)) {
      result.add(toLower(word))
    }

    i += 1
  } while (result.size !== count && i < 10000)

  return Array.from(result)
}

export default {
  clean,
  fixUrl,
  formatPhoneNumber,
  getFirstLink,
  makeAcronym,
  noSpaces,
  randomWords,
  replaceWithComponent,
  sanitize,
  singleSpaces,
  stringToColor,
  uuidv4,
}
