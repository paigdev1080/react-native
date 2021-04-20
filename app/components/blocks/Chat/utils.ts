import faker from 'faker'
import { DateTime } from 'luxon'

import forEach from 'lodash/forEach'
import last from 'lodash/last'

faker.seed(104)
let date = DateTime.local().minus({ days: 16 })

const USER_ID = faker.datatype.uuid()
const OTHER_USER_ID = faker.datatype.uuid()
const PROFILES = {
  [USER_ID]: {
    firstName: faker.name.firstName(),
    lastName: faker.name.lastName(),
  },
  [OTHER_USER_ID]: {
    firstName: faker.name.firstName(),
    lastName: faker.name.lastName(),
    photoUrl: faker.image.cats(150, 150),
  },
}

function testMessage(wordsCount?: number) {
  date = date.plus({ minutes: faker.datatype.number(10) * (faker.datatype.boolean() ? 1000 : 1) })
  const userId = faker.datatype.boolean() ? USER_ID : OTHER_USER_ID

  return {
    id: faker.datatype.uuid(),
    userId,
    message: faker.lorem.sentence(wordsCount),
    insertedAt: date,
    user: {
      profile: PROFILES[userId],
    },
  }
}

const TEST_MESSAGES = [
  testMessage(1),
  testMessage(4),
  testMessage(40),
  testMessage(30),
  testMessage(),
  testMessage(40),
  testMessage(),
  testMessage(),
  testMessage(),
  testMessage(),
  testMessage(),
  testMessage(),
  testMessage(),
  testMessage(),
  testMessage(),
]

function processMessages(messages: any[]) {
  if (!messages || messages.length === 0) {
    return []
  }

  const reversedMessages = Array.from(messages).reverse()
  const [firstMessage, ...restMessages] = [...messages].reverse()
  const result = [
    {
      date: DateTime.fromISO(firstMessage.insertedAt),
      data: [firstMessage],
    },
  ]

  let lastDate = DateTime.fromISO(firstMessage.insertedAt) as DateTime
  forEach(restMessages, (message) => {
    const messageDate = DateTime.fromISO(message.insertedAt)
    const sameDay = messageDate.hasSame(lastDate, 'day')
    if (!sameDay) {
      result.push({ date: messageDate, data: [] })
    }

    const lastSection = last(result)
    if (lastSection) {
      // console.log('messages diff', messageDate.diff(lastDate).as('seconds'))
      lastSection.data.push({
        ...message,
        showDate: messageDate.diff(lastDate).as('seconds') > 600,
      })
    }

    lastDate = messageDate
  })

  return result
}

export { processMessages, testMessage, TEST_MESSAGES, USER_ID }
