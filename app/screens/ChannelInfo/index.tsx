import React, { useCallback, useState } from 'react'
import { TouchableOpacity } from 'react-native'
import { ApolloCache, useMutation, useQuery } from '@apollo/client'
import { StackScreenProps } from '@react-navigation/stack'

import muteChannelMutation from 'graphql/mutations/chat/muteChannel.graphql'
import unmuteChannelMutation from 'graphql/mutations/chat/unmuteChannel.graphql'
import chatAttachmentsQuery from 'graphql/queries/chat/attachments.graphql'
import chatChannelQuery from 'graphql/queries/chat/channel.graphql'
import chatExpelledUsersQuery from 'graphql/queries/chat/expelledUsers.graphql'

import { ChatAttachmentKind } from 'constants/enums'

import { useApp } from 'services/app'
import t from 'services/i18n'
import { showError } from 'services/toast'

import Utils from 'utils'

import { ChannelInviteLink, SeparationLine } from 'components/blocks'
import { ChannelAttachmentList } from 'components/new/blocks'
import { ScrollViewCover } from 'components/new/ui'
import { Column, FlatList, Row, Switch, Text } from 'components/ui'

const toggleMuted = (cache: ApolloCache<any>, channelId: string, muted: boolean) => {
  const id = cache.identify({
    __typename: 'ChatChannel',
    id: channelId,
  })

  cache.modify({
    id,
    fields: { muted: () => muted },
  })
}

type Props = StackScreenProps<Record<string, any | undefined>, string> & {
  channelId: string
  onExpelledUsersOpen?: (channelId: string) => void
  onMembersOpen?: (channelId: string) => void
}

// TODO: rework this screen
// TODO: remove property and use route params
// TODO: localize
function ChannelInfoScreen({
  route,
  channelId: channelIdProp,
  onExpelledUsersOpen,
  onMembersOpen,
}: Props) {
  const channelId = channelIdProp ?? route?.params?.channelId

  const { viewer } = useApp()

  const { data: channelData } = useQuery(chatChannelQuery, {
    variables: { channelId },
    skip: !channelId,
    fetchPolicy: 'network-only',
  })
  const [notificationEnabled, setNotificationEnabled] = useState(!channelData?.channel?.muted)

  const { data: channelAttachmentsData } = useQuery(chatAttachmentsQuery, {
    variables: {
      channelId,
      limit: 1,
      kinds: [ChatAttachmentKind.Animation, ChatAttachmentKind.Image, ChatAttachmentKind.Video],
    },
    skip: !channelId,
  })
  const { data: expelledUsersData } = useQuery(chatExpelledUsersQuery, {
    variables: {
      channelId,
      limit: 1,
    },
    skip: !channelId,
  })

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
    } catch (error: any) {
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
    } catch (error: any) {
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

  const handleMembersOpen = useCallback(() => {
    if (!channelId) return
    onMembersOpen?.(channelId)
  }, [channelId, onMembersOpen])

  const handleExpelledUsersOpen = useCallback(() => {
    if (!channelId) return
    onExpelledUsersOpen?.(channelId)
  }, [channelId, onExpelledUsersOpen])

  const renderListHeader = useCallback(
    () => (
      <>
        <ScrollViewCover />
        <Column backgroundColor="primary" px={5} py={5}>
          <Text color="accent" mb={5} semiBold>
            Info
          </Text>
          <Row mb={5} justifyBetween>
            <Text fontSize={2} semiBold>
              Notification
            </Text>
            <Switch value={notificationEnabled} onChange={handleNotificationsChange} />
          </Row>

          <TouchableOpacity
            activeOpacity={0.8}
            disabled={channelData?.channel?.creatorId !== viewer?.id}
            onPress={handleMembersOpen}
          >
            <Row mb={5} justifyBetween>
              <Text fontSize={2} semiBold>
                Channel member
              </Text>
              <Text color="textSecondary">
                {(channelData?.channel?.participants?.length || 1) - 1}
              </Text>
            </Row>
          </TouchableOpacity>

          <Row mb={5} justifyBetween>
            <Text fontSize={2} semiBold>
              Channel type
            </Text>
            {/* TODO: temp */}
            <Text color="textSecondary">
              {channelData?.channel?.visibility === 'private' ? 'Private' : 'Public'}
            </Text>
          </Row>

          {!!expelledUsersData?.expelledUsers?.totalCount && (
            <TouchableOpacity
              activeOpacity={0.8}
              disabled={channelData?.channel?.creatorId !== viewer?.id}
              onPress={handleExpelledUsersOpen}
            >
              <Row mb={5} justifyBetween>
                <Text fontSize={2} semiBold>
                  Removed users
                </Text>
                <Text color="textSecondary">{expelledUsersData?.expelledUsers?.totalCount}</Text>
              </Row>
            </TouchableOpacity>
          )}

          {channelData?.channel?.creatorId === viewer?.id && (
            <Column>
              <SeparationLine mb={5} />
              <ChannelInviteLink channelInfo={channelData?.channel} />
            </Column>
          )}
        </Column>
        {!!channelAttachmentsData?.attachments?.totalCount && (
          <ChannelAttachmentList channelId={channelId} mt={3} />
        )}
      </>
    ),
    [
      channelData,
      channelAttachmentsData,
      expelledUsersData,
      channelId,
      notificationEnabled,
      viewer,
      handleNotificationsChange,
      handleExpelledUsersOpen,
      handleMembersOpen,
    ],
  )

  return <FlatList ListHeaderComponent={renderListHeader} data={[]} renderItem={() => null} />
}
export default ChannelInfoScreen
