import React from 'react'
import Video from 'react-native-video'

import { ATTACHMENT_SIZE } from '../styles'

type Props = {
  url?: string
}

function UserMessageItemVideo({ url }: Props) {
  return (
    <Video
      source={{ uri: url }}
      style={{ width: ATTACHMENT_SIZE, height: ATTACHMENT_SIZE }}
      paused
    />
  )
}

export default UserMessageItemVideo
