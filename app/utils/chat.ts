import { DateTime } from 'luxon'

import join from 'lodash/join'
import map from 'lodash/map'
import reject from 'lodash/reject'
import some from 'lodash/some'

import UserUtils from './user'

const getOtherParticipants = (channel: Api.ChatChannel, viewer: Api.Viewer) =>
  reject(channel.participants || [], { user: { id: viewer.id } })

const getParticipantsName = (participants: Api.ChatParticipant[]) =>
  join(
    map(participants, (item) => UserUtils.getNickname(item.user)),
    ', ',
  )

const getParticipantsOnline = (participants: Api.ChatParticipant[]) =>
  some(participants, 'user.online')

const isSameDate = (messageA: Api.ChatMessage, messageB: Api.ChatMessage | null) => {
  if (!messageB) return false

  const lDT = DateTime.fromISO(messageA.insertedAt)
  const rDT = DateTime.fromISO(messageA.insertedAt)

  return lDT.hasSame(rDT, 'day')
}

const isSameTime = (messageA: Api.ChatMessage, messageB: Api.ChatMessage | null) => {
  if (!messageB) return false

  const lTime = DateTime.fromISO(messageA.insertedAt).toLocaleString(DateTime.TIME_SIMPLE)
  const rTime = DateTime.fromISO(messageB.insertedAt).toLocaleString(DateTime.TIME_SIMPLE)

  return lTime === rTime
}

const isSameUser = (messageA: Api.ChatMessage, messageB: Api.ChatMessage | null) =>
  messageA?.userId === messageB?.userId

export default {
  getOtherParticipants,
  getParticipantsName,
  getParticipantsOnline,
  isSameDate,
  isSameTime,
  isSameUser,
}

// import { DateTime } from 'luxon'

// import { CHANNEL_KINDS } from 'constants/chat'

// export const isDMChannel = channel =>
//   get(channel, 'kind') === CHANNEL_KINDS.direct

// export const isGroupChannel = channel =>
//   get(channel, 'name') !== null && get(channel, 'stageId') === null

// export const isTaskChannel = channel =>
//   get(channel, 'kind') === CHANNEL_KINDS.task

// export const isStageChannel = channel =>
//   get(channel, 'name') === null && get(channel, 'stageId') !== null

// export const isChannelChatKind = kind =>
//   includes([CHANNEL_KINDS.stage, CHANNEL_KINDS.task], kind)

// export const isSameDay = ({ timestamps }) => {
//   if (!timestamps[1]) {
//     return false
//   }

//   const lDT = DateTime.fromISO(timestamps[0])
//   const rDT = DateTime.fromISO(timestamps[1])

//   return lDT.hasSame(rDT, 'day')
// }

// export const isSameUser = ({ users }) =>
//   get(users, '0.id') === get(users, '1.id')

// export const shouldDisplaySender = ({ messages = [], isOwnMessage }) => {
//   if (isOwnMessage) {
//     return false
//   }

//   const uSame = isSameUser({
//     users: [get(messages, '0.user'), get(messages, '1.user')],
//   })
//   const dSame = isSameDay({
//     timestamps: [get(messages, '0.insertedAt'), get(messages, '1.insertedAt')],
//   })

//   return !(uSame && dSame)
// }

// export const formatMessageDay = ({ message }) => {
//   const lDT = DateTime.fromISO(message.insertedAt)
//   const rDT = DateTime.local()

//   if (lDT.hasSame(rDT, 'day')) {
//     return 'Today'
//   }

//   if (lDT.hasSame(rDT.minus({ day: 1 }), 'day')) {
//     return 'Yesterday'
//   }

//   return lDT.toLocaleString(DateTime.DATE_MED)
// }
