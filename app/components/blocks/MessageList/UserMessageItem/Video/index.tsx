import React from 'react'
import Video from 'react-native-video'

import { ATTACHMENT_SIZE } from '../styles'

type Props = {
  attachment?: Api.ChatAttachment
}

function UserMessageItemVideo({ attachment }: Props) {
  return (
    <Video
      source={{ uri: attachment?.content?.url }}
      style={{ width: ATTACHMENT_SIZE, height: ATTACHMENT_SIZE }}
      paused
    />
  )
}

export default UserMessageItemVideo
