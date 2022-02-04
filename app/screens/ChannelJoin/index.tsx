import React, { useCallback, useEffect, useState } from 'react'
import { useMutation, useQuery } from '@apollo/client'
import { StackScreenProps } from '@react-navigation/stack'

import findIndex from 'lodash/findIndex'

import joinToChannelByInvitationTokenMutation from 'graphql/mutations/chat/joinToChannelByInvitationToken.graphql'
import channelByInvitationTokenQuery from 'graphql/queries/chat/channelByInvitationToken.graphql'
import channelsQuery from 'graphql/queries/chat/channels.graphql'

import { CHANNELS_QUERY_LIMIT } from 'constants/values'

import { useApp } from 'services/app'
import t from 'services/i18n'
import { showError } from 'services/toast'

import Utils from 'utils'

import { UserImage } from 'components/blocks'
import { Button, Column, Text } from 'components/ui'

type Props = StackScreenProps<Record<string, any | undefined>, string> & {
  onChannelOpen?: (channel: Api.ChatChannel) => void
}

function ChannelJoinScreen({ route, onChannelOpen }: Props) {
  const [loading, setLoading] = useState(false)
  const { viewer } = useApp()

  const handleChannelQueryCompleted = useCallback(
    (data) => {
      const channel = data?.channelByInvitationToken as Api.ChatChannel | undefined
      if (
        !channel ||
        findIndex(channel.participants, (participant) => participant.user.id === viewer?.id) === -1
      ) {
        return
      }

      onChannelOpen?.(channel)
    },
    [viewer, onChannelOpen],
  )

  const { data: channelData } = useQuery(channelByInvitationTokenQuery, {
    variables: { token: route.params?.token },
    skip: !route.params?.token,
    onCompleted: handleChannelQueryCompleted,
  })
  const channel = channelData?.channelByInvitationToken as Api.ChatChannel | undefined

  const [joinToChannelByInvitationToken] = useMutation(joinToChannelByInvitationTokenMutation, {
    // TODO: hotfix for lack of proper channel updater
    refetchQueries: [{ query: channelsQuery, variables: { limit: CHANNELS_QUERY_LIMIT } }],
  })

  const handleJoinChannel = useCallback(async () => {
    if (!route.params?.token || !channel) return

    try {
      setLoading(true)
      await joinToChannelByInvitationToken({ variables: { token: route.params.token } })
      onChannelOpen?.(channel)
    } catch (error) {
      setLoading(false)
      showError({
        title: t('common.toastMessage.error.title'),
        message: Utils.Error.formatMessage(error.message),
      })
    }
  }, [channel, route, joinToChannelByInvitationToken, onChannelOpen])

  if (!channel) {
    return null
  }

  return (
    <Column py={6} alignCenter justifyBetween stretch>
      <Column px={5} alignCenter>
        <UserImage
          image={channel.avatar?.medium?.url}
          label={channel.name}
          labelColorString={channel?.id}
          size={120}
        />
        <Text fontSize={2} mt={5} alignCenter bold>
          {channel.name}
        </Text>
        {!!channel.description && (
          <Text mt={3} alignCenter>
            {channel.description}
          </Text>
        )}
      </Column>
      <Button loading={loading} title="JOIN CHANNEL" width={240} onPress={handleJoinChannel} />
    </Column>
  )
}

export default ChannelJoinScreen
