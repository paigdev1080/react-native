import React, { useCallback, useMemo, useState } from 'react'
import { useMutation, useQuery } from '@apollo/client'
import { StackScreenProps } from '@react-navigation/stack'

import UfoAbductionImage from 'assets/images/ufoAbduction.svg'

import joinToChannelByInvitationTokenMutation from 'graphql/mutations/chat/joinToChannelByInvitationToken.graphql'
import channelByInvitationTokenQuery from 'graphql/queries/chat/channelByInvitationToken.graphql'
import channelsQuery from 'graphql/queries/chat/channels.graphql'

import { CHANNELS_QUERY_LIMIT, ChatChannelKind } from 'constants/values'

import t from 'services/i18n'
import { showError } from 'services/toast'

import Utils from 'utils'

import { UserImage } from 'components/blocks'
import { LoaderModal } from 'components/blocks/modals'
import { Column, Row, Text } from 'components/ui'

import { ActionButton, NotFoundContainer } from './styles'

type Props = StackScreenProps<Record<string, any | undefined>, string> & {
  onChannelOpen?: (channel: Api.ChatChannel) => void
}

function ChannelJoinScreen({ route, onChannelOpen }: Props) {
  const [loading, setLoading] = useState(false)

  const handleChannelQueryCompleted = useCallback(
    (data) => {
      const channel = data?.channelByInvitationToken as Api.ChatChannel | undefined
      if (!channel?.isParticipant) {
        return
      }

      onChannelOpen?.(channel)
    },
    [onChannelOpen],
  )

  const { data: channelData, loading: channelLoading } = useQuery(channelByInvitationTokenQuery, {
    variables: { token: route.params?.token },
    skip: !route.params?.token,
    onCompleted: handleChannelQueryCompleted,
    fetchPolicy: 'network-only',
  })
  const channel = channelData?.channelByInvitationToken as Api.ChatChannel | undefined

  const subtitle = useMemo(() => {
    if (!channel) return undefined

    if (channel.kind === ChatChannelKind.Group) {
      return t('common.members', { count: channel.participantsCount })
    }
    if (channel.kind === ChatChannelKind.Broadcast) {
      return t('common.subscribers', { count: channel.participantsCount })
    }

    return undefined
  }, [channel])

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
    } catch (error: any) {
      setLoading(false)
      showError({
        title: t('common.toastMessage.error.title'),
        message: Utils.Error.formatMessage(error.message),
      })
    }
  }, [channel, route, joinToChannelByInvitationToken, onChannelOpen])

  if (channelLoading) {
    return null
  }

  if (!channel) {
    return (
      <Column alignCenter justifyCenter stretch>
        <NotFoundContainer>
          <UfoAbductionImage />
          <Text mt={4} medium>
            Channel not found
          </Text>
          <Text color="textSecondary" fontSize={0} mt={3}>
            The link address may have changed.
          </Text>
        </NotFoundContainer>
      </Column>
    )
  }

  return (
    <Column justifyBetween stretch>
      <Column>
        <Row backgroundColor="primary" px={5} py={4} alignCenter>
          <UserImage
            image={channel.avatar?.medium?.url}
            label={channel.name}
            labelColorString={channel?.id}
            size={50}
          />
          <Column ml={4}>
            <Text fontSize={2} numberOfLines={1} semiBold>
              {channel.name}
            </Text>
            {!!subtitle && (
              <Text color="textSecondary" mt={1} numberOfLines={1}>
                {subtitle}
              </Text>
            )}
          </Column>
        </Row>
        {!!channel?.description && (
          <Column backgroundColor="primary" mt={2} p={5}>
            <Text color="accent" medium>
              Description
            </Text>

            <Text mt={3}>
              Amet minim mollit non deserunt ullamco est sit aliqua dolor do amet sint. Velit
              officia consequat duis enim velit mollit.
            </Text>
          </Column>
        )}
      </Column>

      <ActionButton mx={5} onPress={handleJoinChannel}>
        <Text color="textContrast" fontSize={2} semiBold>
          Join
        </Text>
      </ActionButton>
      <LoaderModal visible={loading} />
    </Column>
  )
}

export default ChannelJoinScreen
