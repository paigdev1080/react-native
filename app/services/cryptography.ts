import isaac from 'isaac'
import bcrypt from 'react-native-bcrypt'

import map from 'lodash/map'
import range from 'lodash/range'

isaac.seed(500)
// TODO: something's wrong with execution order here. fallback is set after first bcrypt call
bcrypt.setRandomFallback((len) => map(range(0, len), () => Math.floor(isaac.random() * 256)))
// --

async function hash(value: string): Promise<string | undefined> {
  return new Promise((resolve) => {
    bcrypt.hash(value, 10, (error, result) => {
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

export { hash, compare }
