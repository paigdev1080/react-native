import React, { useCallback, useState } from 'react'
import { ApolloCache, useMutation, useQuery } from '@apollo/client'

import muteChannelMutation from 'graphql/mutations/chat/muteChannel.graphql'
import unmuteChannelMutation from 'graphql/mutations/chat/unmuteChannel.graphql'
import chatChannelQuery from 'graphql/queries/chat/channel.graphql'

import t from 'services/i18n'
import { showError } from 'services/toast'

import Utils from 'utils'

import { InviteLink } from 'screens/ChannelSettings'
import { Divider } from 'screens/CreateChannel/styles'

import { Column, Row, Switch, Text } from 'components/ui'

const toggleMuted = (cache: ApolloCache<any>, channelId: string, muted: boolean) => {
  const id = cache.identify({
    __typename: 'ChatChannel',
    channelId,
  })

  cache.modify({
    id,
    fields: { muted: () => muted },
  })
}

type Props = {
  channelId: string
  navigator?: any
}

function ChannelInfoScreen({ channelId: channelIdProp, navigator }: Props) {
  const channelId = channelIdProp

  const { data: channelData } = useQuery(chatChannelQuery, {
    variables: { channelId },
    skip: !channelId,
  })
  const [notificationEnabled, setNotificationEnabled] = useState(!channelData?.channel?.muted)

  const channelName = channelData?.channel?.name

  const channelOptions = [
    {
      id: 1,
      title: `sappchat/${channelName}`,
    },
  ]

  const [muteChannel] = useMutation(muteChannelMutation, {
    update: (cache, { data }) => {
      if (data.muteChannel.ok) {
        toggleMuted(cache, channelId, true)
      }
    },
  })

  const [unmuteChannel] = useMutation(unmuteChannelMutation, {
    update: (cache, { data }) => {
      if (data.unmuteChannel.ok) {
        toggleMuted(cache, channelId, false)
      }
    },
  })

  const handleMute = useCallback(async () => {
    try {
      console.log('mute')
      await muteChannel({
        variables: { channelId },
        optimisticResponse: () => ({
          muteChannel: {
            __typename: 'Result',
            ok: true,
          },
        }),
      })
    } catch (error) {
      showError({
        title: t('common.toastMessage.error.title'),
        message: Utils.Error.formatMessage(error.message),
      })
    }
  }, [channelId, muteChannel])

  const handleUnmute = useCallback(async () => {
    try {
      console.log('unmute')
      await unmuteChannel({
        variables: { channelId },
        optimisticResponse: () => ({
          unmuteChannel: {
            __typename: 'Result',
            ok: true,
          },
        }),
      })
    } catch (error) {
      showError({
        title: t('common.toastMessage.error.title'),
        message: Utils.Error.formatMessage(error.message),
      })
    }
  }, [channelId, unmuteChannel])

  const handleNotificationsChange = useCallback(
    (nextValue) => {
      nextValue ? handleUnmute() : handleMute()
      setNotificationEnabled(!notificationEnabled)
    },
    [handleMute, handleUnmute, notificationEnabled],
  )

  return (
    <Column pt={15} px={15}>
      <Text color="#0073F7" fontSize={2} mb={5}>
        Info
      </Text>
      <Row mb={5} justifyBetween>
        <Text fontSize={2}>Notification</Text>
        <Switch value={notificationEnabled} onChange={handleNotificationsChange} />
      </Row>

      <Row mb={5} justifyBetween>
        <Text fontSize={2}>Channel member</Text>
        <Text>{channelData?.channel?.participants.length - 1}</Text>
      </Row>

      <Row mb={16} justifyBetween>
        <Text fontSize={2}>Channel type</Text>
        <Text>Private</Text>
      </Row>

      <Divider border="0.5px solid #e8e8e8" mb={5} />

      <Row>
        <InviteLink channelOptions={channelOptions} navigator={navigator} />
      </Row>
    </Column>
  )
}
export default ChannelInfoScreen
