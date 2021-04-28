import 'react-native-get-random-values'

import { formatPhoneNumberIntl } from 'react-phone-number-input'
import stringReplace from 'react-string-replace'
import { v4 } from 'uuid'

import compact from 'lodash/compact'
import join from 'lodash/join'
import map from 'lodash/map'
import split from 'lodash/split'
import startsWith from 'lodash/startsWith'
import trim from 'lodash/trim'

const formatPhoneNumber = (phoneNumber: string) => {
  const processedPhoneNumber = startsWith(phoneNumber, '+') ? phoneNumber : `+${phoneNumber}`
  return formatPhoneNumberIntl(processedPhoneNumber)
}

const makeAcronym = (value: string) =>
  join(
    map(compact(split(value, ' ')), (item) => item[0].toUpperCase()),
    '',
  )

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

export default {
  clean,
  formatPhoneNumber,
  makeAcronym,
  noSpaces,
  replaceWithComponent,
  sanitize,
  singleSpaces,
  stringToColor,
  uuidv4,
}
