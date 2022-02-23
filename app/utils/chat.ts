import { DateTime } from 'luxon'

import join from 'lodash/join'
import map from 'lodash/map'
import reject from 'lodash/reject'
import some from 'lodash/some'

import UserUtils from './user'

const getConversationName = (channel: Api.ChatChannel, viewer: Api.Viewer) => {
  if (channel.name) return channel.name

  const participants = getOtherParticipants(channel, viewer)
  return getParticipantsName(participants)
}

function getConversationNameV2(
  channel: Api.ChatChannel,
  excludeId: string,
  participants: Api.ChatParticipant[] = [],
) {
  if (channel.name) return channel.name
  if (participants.length) {
    return getParticipantsName(getOtherParticipantsV2(excludeId, participants))
  }

  return ''
}

function getOtherParticipantsV2(excludeId: string, participants: Api.ChatParticipant[] = []) {
  return reject(participants, { user: { id: excludeId } })
}

const getOtherParticipants = (channel: Api.ChatChannel, viewer: Api.Viewer) =>
  reject(channel.participants || [], { user: { id: viewer.id } })

const getParticipantsName = (participants: Api.ChatParticipant[] = []) =>
  join(
    map(participants, (item) => UserUtils.getNickname(item.user)),
    ', ',
  )

const getParticipantsOnline = (participants: Api.ChatParticipant[]) =>
  some(participants, 'user.online')

const getRelativeTime = (message: Api.ChatMessage) => {
  const lDT = DateTime.fromISO(message.createdAt)
  const rDT = DateTime.local()

  const sameDate = lDT.hasSame(rDT, 'day')
  const sameYear = lDT.hasSame(rDT, 'year')

  if (sameDate) return lDT.toLocaleString(DateTime.TIME_SIMPLE)
  if (sameYear) return lDT.toFormat('MM/dd')

  return lDT.toLocaleString(DateTime.DATE_SHORT)
}

const isSameDate = (messageA: App.ChatMessage, messageB: App.ChatMessage | null) => {
  if (!messageB) return false

  const lDT = DateTime.fromISO(messageA.createdAt)
  const rDT = DateTime.fromISO(messageB.createdAt)

  return lDT.hasSame(rDT, 'day')
}

const isSameTime = (messageA: Api.ChatMessage, messageB: Api.ChatMessage | null) => {
  if (!messageB) return false

  const lTime = DateTime.fromISO(messageA.createdAt).toLocaleString(DateTime.TIME_SIMPLE)
  const rTime = DateTime.fromISO(messageB.createdAt).toLocaleString(DateTime.TIME_SIMPLE)

  return lTime === rTime
}

const isSameUser = (messageA: Api.ChatMessage, messageB: Api.ChatMessage | null) =>
  messageA?.userId === messageB?.userId

const isLastRead = (messageA: Api.ChatMessage, messageB: Api.ChatMessage | null) =>
  !!messageA?.read && !messageB?.read

const isUnread = (channel: Api.ChatChannel, message: Api.ChatMessage) =>
  !channel.lastReadAt ||
  message.createdAt > channel.lastReadAt ||
  (channel.lastReadAt === null && message.createdAt)

const isUserAdmin = (channel?: Api.ChatChannel, user?: Api.User | Api.Viewer) =>
  some(
    channel?.participants,
    (participantItem: Api.ChatParticipant) =>
      participantItem?.user?.id === user?.id && participantItem.admin,
  )

export default {
  getConversationNameV2,
  getOtherParticipantsV2,
  getParticipantsName,

  getConversationName,
  getOtherParticipants,
  getParticipantsOnline,
  getRelativeTime,
  isLastRead,
  isSameDate,
  isSameTime,
  isSameUser,
  isUnread,
  isUserAdmin,
}
