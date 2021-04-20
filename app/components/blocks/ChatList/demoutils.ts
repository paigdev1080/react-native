import find from 'lodash/find'

// NOTE: utils to record demo

export const users = {
  'dcae9ad4-3f8e-40e6-9b08-a0db90f88c69': 'timfreeman',
  '7bd25036-1662-46de-b63b-7277d6c27ef3': 'cosmiccat',
}

export function channels(data) {
  return data?.channels || []
}

export function participantId(channel, viewer) {
  const otherParticipant = find(channel?.participants, (p) => p.userId !== viewer?.id)
  if (!otherParticipant) return null

  return otherParticipant.userId
}
