import React, { useMemo, useState } from 'react'
import { useQuery } from '@apollo/client'

import head from 'lodash/head'

import chatChannelQuery from 'graphql/queries/chat/channel.graphql'

import { ChatChannelKind } from 'constants/values'

import { useApp } from 'services/app'

import Utils from 'utils'

import { InviteLink } from 'screens/ChannelSettings'
import { Divider } from 'screens/CreateChannel/styles'

import { Column, Row, Switch, Text } from 'components/ui'

function EditChannelInfoScreen({ channelId: channelIdProp }) {
  const [notificationEnabled, setNotificationEnabled] = useState(true)
  const toggleSwitch = () => setNotificationEnabled((previousState) => !previousState)

  const { viewer } = useApp()

  const channelId = channelIdProp

  const { data } = useQuery(chatChannelQuery, {
    variables: { channelId },
    skip: !channelId,
  })

  const { isGroup, name, online, user, participants } = useMemo(() => {
    if (!data || !viewer) return {}

    const participantsInner = Utils.Chat.getOtherParticipants(data?.channel, viewer)
    return {
      isGroup: data?.channel?.kind === ChatChannelKind.Group,
      participants: participantsInner,
      name: Utils.Chat.getConversationName(data?.channel, viewer),
      online: Utils.Chat.getParticipantsOnline(participants),
      user: head(participantsInner)?.user,
    }
  }, [data, viewer])

  const channelName = name

  const channelOptions = [
    {
      id: 1,
      title: `sappchat/${channelName}`,
    },
  ]

  return (
    <Column pt={15} px={15}>
      <Text color="#0073F7" fontSize={2} mb={5}>
        Info
      </Text>
      <Row mb={5} justifyBetween>
        <Text fontSize={2}>Notification</Text>
        <Switch value={notificationEnabled} onChange={toggleSwitch} />
      </Row>

      <Row mb={5} justifyBetween>
        <Text fontSize={2}>Channel member</Text>
        <Text>{participants.length}</Text>
      </Row>

      <Row mb={16} justifyBetween>
        <Text fontSize={2}>Channel type</Text>
        <Text>Private</Text>
      </Row>

      <Divider border="0.5px solid #e8e8e8" mb={5} />

      <Row>
        <InviteLink channelOptions={channelOptions} />
      </Row>
    </Column>
  )
}
export default EditChannelInfoScreen
