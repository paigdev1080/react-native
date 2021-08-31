import { Platform } from 'react-native'
import isaac from 'isaac'
import bcrypt from 'react-native-bcrypt'

import map from 'lodash/map'
import range from 'lodash/range'

const SALT_LENGTH = Platform.select({
  android: 5,
  default: 10,
})

function initialize() {
  isaac.seed(500)
  bcrypt.setRandomFallback((len) => map(range(0, len), () => Math.floor(isaac.random() * 256)))
}

async function hash(value: string): Promise<string | undefined> {
  return new Promise((resolve) => {
    bcrypt.hash(value, SALT_LENGTH, (error, result) => {
      resolve(error ? undefined : result)
    })
  })
}

async function compare(value: string, hashValue: string): Promise<boolean> {
  return new Promise((resolve) => {
    bcrypt.compare(value, hashValue, (error, result) => {
      resolve(!error && result)
    })
  })
}

export { initialize, hash, compare }
