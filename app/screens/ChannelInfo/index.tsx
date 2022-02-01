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
      await muteChannel({
        variables: { id: channelId },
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
      await unmuteChannel({
        variables: { id: channelId },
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
      if (nextValue) {
        handleUnmute()
      } else {
        handleMute()
      }
      setNotificationEnabled(!notificationEnabled)
    },
    [handleMute, handleUnmute, notificationEnabled],
  )

  return (
    <Column pt={15} px={15}>
      <Text color="#0073F7" mb={5} bold>
        Info
      </Text>
      <Row mb={5} justifyBetween>
        <Text fontSize={2} bold>
          Notification
        </Text>
        <Switch value={notificationEnabled} onChange={handleNotificationsChange} />
      </Row>

      <Row mb={5} justifyBetween>
        <Text fontSize={2} bold>
          Channel member
        </Text>
        <Text color="textSecondary">{channelData?.channel?.participants.length - 1}</Text>
      </Row>

      <Row mb={16} justifyBetween>
        <Text fontSize={2} bold>
          Channel type
        </Text>
        {/* TODO: temp */}
        <Text color="textSecondary">
          {channelData?.channel?.visibility === 'private' ? 'Private' : 'Public'}
        </Text>
      </Row>

      <Divider border="0.5px solid #e8e8e8" mb={5} />

      <Row>
        <InviteLink channelOptions={channelOptions} navigator={navigator} />
      </Row>
    </Column>
  )
}
export default ChannelInfoScreen
