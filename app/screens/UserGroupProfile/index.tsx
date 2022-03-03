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
import updateChannelMutation from 'graphql/mutations/chat/updateChannel.graphql'
import attachmentsQuery from 'graphql/queries/chat/attachments.graphql'
import channelQuery from 'graphql/queries/chat/channel.graphql'
import ChatChannelUpdater from 'graphql/updaters/chatChannel'

import { ChatAttachmentKind } from 'constants/enums'
import { ChatChannelKind } from 'constants/values'

import { useApp } from 'services/app'
import t, { useScopedI18n } from 'services/i18n'
import { showError, showSuccess } from 'services/toast'

import Utils from 'utils'

import { AttachmentsPreview, FloatingButton } from 'components/blocks'
import { ActionSheet } from 'components/new/ui'
import { Column, Row, ScrollView, Switch } from 'components/ui'

import Description from './Description'
import Header from './Header'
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
    channelId,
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

  const { data: cData } = useQuery(channelQuery, {
    variables: { channelId },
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

  const channel = cData?.channel
  const muted = channel?.muted
  const isCreator = viewer?.id === channel?.creatorId

  const {
    description,
    isGroup,
    isBroadcast,
    participantsCount,
    administratorsCount,
    avatar,
    name,
  } = useMemo(
    () => ({
      isGroup: channel?.kind === ChatChannelKind.Group,
      isBroadcast: channel?.kind === ChatChannelKind.Broadcast,
      participantsCount: channel?.participantsCount,
      administratorsCount: channel?.participants.filter((p: Api.ChatParticipant) => p.admin).length,
      description: channel?.description,
      avatar: channel?.avatar?.medium?.url,
      name: Utils.Chat.getConversationName(channel, viewer as any),
    }),
    [channel, viewer],
  )

  const subtitle = useMemo(() => {
    if (isGroup) {
      return c('phrase.members', { count: participantsCount })
    }

    if (isBroadcast) {
      return c('phrase.subscribers', { count: participantsCount })
    }

    return ''
  }, [isGroup, isBroadcast, participantsCount, c])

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

  const [updateChannel] = useMutation(updateChannelMutation)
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
        variables: { channelId },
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
        variables: { channelId },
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
    (nextValue) => (nextValue ? handleUnmute() : handleMute()),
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
    const id = cData?.channel?.id
    if (!id) return

    onAttachmentsOpen?.(id)
  }, [cData, onAttachmentsOpen])

  const handleChangeName = useCallback(
    async (value: string) => {
      try {
        await updateChannel({
          variables: { channelId, name: value },
        })

        showSuccess({
          title: s('toastMessage.nameChanged.title'),
          message: s('toastMessage.nameChanged.message'),
        })
      } catch (error: any) {
        showError({
          title: t('common.toastMessage.error.title'),
          message: Utils.Error.formatMessage(error.message),
        })
      }
    },
    [channelId, s, updateChannel],
  )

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

  if (!cData) {
    return null
  }

  return (
    <ScrollView>
      <Header image={avatar} name={name} subtitle={subtitle} />
      <Row height="2px" stretch />
      <Description description={description} />

      <Column bg="primary" stretch>
        <Option
          renderAccessory={() => <Switch value={!muted} onChange={handleNotificationsChange} />}
          title={s('button.notifications')}
          onPress={() => handleNotificationsChange(muted)}
        />

        <Option
          title={s('button.groupMembers')}
          value={participantsCount}
          onPress={handleShowMembers}
        />

        <Option
          title={s('button.administrators')}
          value={administratorsCount}
          onPress={() => handleShowMembers(true)}
        />

        {/* <Option title={s('button.remotedMembers')} value="555" /> */}
      </Column>

      {hasAttachments && (
        <>
          <Column backgroundColor="userProfile.separator.bg" height={1} mx={5} my={3} />
          <AttachmentsPreview channelId={channelId} px={5} onViewMore={handleAttachmentsViewMore} />
        </>
      )}

      {/* {renderSubsection()} */}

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
