import React, { useCallback, useEffect, useMemo, useState } from 'react'
import { ApolloCache, useMutation, useQuery } from '@apollo/client'
import { useNavigation } from '@react-navigation/native'
import { StackScreenProps } from '@react-navigation/stack'

import ChatIcon from 'assets/images/tabs/chat.svg'
import ThreeDotsIcon from 'assets/images/threeDots.svg'

import deleteChannelMutation from 'graphql/mutations/chat/deleteChannel.graphql'
import leaveChannelMutation from 'graphql/mutations/chat/leaveChannel.graphql'
import muteChannelMutation from 'graphql/mutations/chat/muteChannel.graphql'
import unmuteChannelMutation from 'graphql/mutations/chat/unmuteChannel.graphql'
import attachmentsQuery from 'graphql/queries/chat/attachments.graphql'
import channelQuery from 'graphql/queries/chat/channel.graphql'
import ChatChannelUpdater from 'graphql/updaters/chatChannel'

import { ChatAttachmentKind } from 'constants/enums'

import { useApp } from 'services/app'
import t, { useScopedI18n } from 'services/i18n'
import { showError } from 'services/toast'

import Utils from 'utils'

import { AttachmentsPreview, ChannelInviteLink, FloatingButton, UserImage } from 'components/blocks'
import { ActionSheet, ScrollViewCover } from 'components/new/ui'
import { Column, Row, ScrollView, Switch, Text } from 'components/ui'

import Option from './Option'
import { ActionButton } from './styles'

type Props = StackScreenProps<Record<string, any | undefined>, string> & {
  onAttachmentsOpen?: (channelId: string) => void
  onShowMembers: (channelId: string, showAdmins?: boolean) => void
  onDeleteChannel: () => void
  onLeaveChannel: () => void
  onOpenConversation: (channel: Api.ChatChannel) => void
}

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

enum Options {
  LeaveGroup = 1,
  DeleteGroup,
}

// TODO: add attachments section
function UserGroupProfileScreen({
  route,
  onAttachmentsOpen,
  onDeleteChannel,
  onLeaveChannel,
  onShowMembers,
  onOpenConversation,
}: Props) {
  const navigation = useNavigation<any>()

  const s = useScopedI18n('screen.userGroupProfile')
  const c = useScopedI18n('header.conversation')
  const { viewer } = useApp()
  const channelId = route?.params?.channelId

  const [actionSheetVisible, setActionSheetVisible] = useState(false)

  const { data: channelData } = useQuery(channelQuery, {
    variables: { channelId },
    skip: !channelId,
  })

  const { data: attachmentsData } = useQuery(attachmentsQuery, {
    variables: {
      channelId,
      limit: 1,
      kinds: [
        ChatAttachmentKind.Animation,
        ChatAttachmentKind.Image,
        ChatAttachmentKind.Link,
        ChatAttachmentKind.Video,
      ],
    },
    skip: !channelId,
    fetchPolicy: 'cache-and-network',
  })
  const hasAttachments = !!attachmentsData?.attachments?.entities?.length

  const channel = channelData?.channel as Api.ChatChannel | undefined
  const muted = channel?.muted
  const isCreator = viewer?.id === channel?.creatorId

  const { administratorsCount, name } = useMemo(
    () =>
      channel
        ? {
            administratorsCount: channel.participants.filter((p: Api.ChatParticipant) => p.admin)
              .length,
            name: Utils.Chat.getConversationName(channel, viewer as any),
          }
        : {},
    [channel, viewer],
  )

  const options = useMemo(
    () =>
      isCreator
        ? [
            {
              id: Options.DeleteGroup,
              title: s('button.deleteConversation'),
            },
          ]
        : [
            {
              id: Options.LeaveGroup,
              title: s('button.leaveConversation'),
            },
          ],
    [s, isCreator],
  )

  const [deleteChannel] = useMutation(deleteChannelMutation)
  const [leaveChannel] = useMutation(leaveChannelMutation)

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
      const callback = nextValue ? handleUnmute : handleMute
      callback().then()
    },
    [handleMute, handleUnmute],
  )

  const handleDeleteChannel = useCallback(async () => {
    try {
      await deleteChannel({
        variables: { id: channelId },
        update: ChatChannelUpdater.evict(channelId),
      })
      onDeleteChannel()
    } catch (error: any) {
      showError({
        title: t('common.toastMessage.error.title'),
        message: Utils.Error.formatMessage(error.message),
      })
    }
  }, [channelId, deleteChannel, onDeleteChannel])

  const handleLeaveChannel = useCallback(async () => {
    try {
      await leaveChannel({
        variables: { id: channelId },
        update: ChatChannelUpdater.evict(channelId),
      })
      onLeaveChannel()
    } catch (error: any) {
      showError({
        title: t('common.toastMessage.error.title'),
        message: Utils.Error.formatMessage(error.message),
      })
    }
  }, [channelId, leaveChannel, onLeaveChannel])

  const handleShowMembers = useCallback(
    (showAdmins?: boolean) => {
      onShowMembers(channelId, showAdmins)
    },
    [channelId, onShowMembers],
  )

  const handleAttachmentsViewMore = useCallback(() => {
    const id = channelData?.channel?.id
    if (!id) return

    onAttachmentsOpen?.(id)
  }, [channelData, onAttachmentsOpen])

  const handleChat = useCallback(async () => {
    if (channel) {
      onOpenConversation(channel)
    }
  }, [channel, onOpenConversation])

  useEffect(() => {
    navigation.setOptions({
      renderAccessory: ({ tintColor }) => (
        <ActionButton
          mr={6}
          onPress={() => {
            setActionSheetVisible(true)
          }}
        >
          <ThreeDotsIcon fill={tintColor} />
        </ActionButton>
      ),
    })
  }, [navigation])

  const handleActionSheetClose = useCallback(
    (optionId) => {
      setActionSheetVisible(false)
      switch (optionId) {
        case Options.DeleteGroup:
          handleDeleteChannel()
          break
        case Options.LeaveGroup:
          handleLeaveChannel()
          break
        default:
          break
      }
    },
    [handleDeleteChannel, handleLeaveChannel],
  )

  return (
    <ScrollView>
      <ScrollViewCover />
      <Row bg="primary" height="74px" px={5} alignCenter>
        <UserImage
          image={channel?.avatar?.medium?.url}
          label={channel?.name}
          labelColorString={channel?.id}
          size={50}
        />
        <Column pl={4} py={5} justifyAround stretch>
          <Text fontSize={2} lineHeight={2} numberOfLines={1} semiBold>
            {name}
          </Text>
          <Text color="textSecondary" fontSize={1} lineHeight={1} pt={1}>
            {c('phrase.members', { count: channel?.participantsCount })}
          </Text>
        </Column>
      </Row>
      <Row height="2px" stretch />
      {channel?.description ? (
        <Column bg="primary" px={5} py={5} justifyAround stretch>
          <Text color="userProfile.section.color" medium>
            {s('phrase.description')}
          </Text>
          <Text pt={3}>{channel.description}</Text>
        </Column>
      ) : (
        <Row backgroundColor="primary" height="32px" />
      )}

      <Column bg="primary" stretch>
        <Row height="40px" px={5} alignCenter justifyBetween>
          <Column>
            <Text numberOfLines={1} medium>
              {s('button.notifications')}
            </Text>
          </Column>
          <Switch value={!muted} onChange={handleNotificationsChange} />
        </Row>
        <Option
          title={s('button.groupMembers')}
          value={channel?.participantsCount}
          onPress={handleShowMembers}
        />
        <Option
          title={s('button.administrators')}
          value={administratorsCount}
          onPress={() => handleShowMembers(true)}
        />
      </Column>
      <ChannelInviteLink channelInfo={channel} mt={3} p={5} />

      {hasAttachments && (
        <>
          <Column backgroundColor="userProfile.separator.bg" height={1} mx={5} my={3} />
          <AttachmentsPreview channelId={channelId} px={5} onViewMore={handleAttachmentsViewMore} />
        </>
      )}

      <FloatingButton
        icon={({ tintColor }) => <ChatIcon fill={tintColor} />}
        right={5}
        top="52px"
        onPress={handleChat}
      />
      <ActionSheet
        options={options}
        title="Settings"
        visible={actionSheetVisible}
        onClose={handleActionSheetClose}
      />
    </ScrollView>
  )
}

export default UserGroupProfileScreen
