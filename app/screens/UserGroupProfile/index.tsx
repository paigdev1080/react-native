import React, { useCallback } from 'react'
import { ApolloCache, useMutation, useQuery } from '@apollo/client'
import { StackScreenProps } from '@react-navigation/stack'

import { bellIcon, pencilIcon, peopleIcon, trashBinIcon } from 'assets/images'

import deleteChannelMutation from 'graphql/mutations/chat/deleteChannel.graphql'
import leaveChannelMutation from 'graphql/mutations/chat/leaveChannel.graphql'
import muteChannelMutation from 'graphql/mutations/chat/muteChannel.graphql'
import unmuteChannelMutation from 'graphql/mutations/chat/unmuteChannel.graphql'
import channelQuery from 'graphql/queries/chat/channel.graphql'

import { useApp } from 'services/app'
import t, { useScopedI18n } from 'services/i18n'
import { showError } from 'services/toast'

import Utils from 'utils'

import { Column, Icon, ScrollView, Switch, Text } from 'components/ui'

import Option from './Option'

type Props = StackScreenProps<Record<string, any | undefined>, string> & {
  onShowMembers: (channelId: string) => void
  onDeleteChannel: () => void
  onLeaveChannel: () => void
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

function UserGroupProfileScreen({ route, onDeleteChannel, onLeaveChannel, onShowMembers }: Props) {
  const s = useScopedI18n('screen.userGroupProfile')
  const { viewer } = useApp()
  const channelId = route?.params?.channelId

  const { data: cData } = useQuery(channelQuery, {
    variables: { id: channelId },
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

  const [deleteChannel] = useMutation(deleteChannelMutation, {
    update: (cache, { data }) => {
      if (data.deleteChannel.ok) {
        onDeleteChannel()
      }
    },
  })

  const [leaveChannel] = useMutation(leaveChannelMutation, {
    update: (cache, { data }) => {
      if (data.leaveChannel.ok) {
        onLeaveChannel()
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
    (nextValue) => (nextValue ? handleUnmute() : handleMute()),
    [handleMute, handleUnmute],
  )

  const handleDeleteChannel = useCallback(async () => {
    try {
      await deleteChannel({ variables: { channelId } })
    } catch (error) {
      showError({
        title: t('common.toastMessage.error.title'),
        message: Utils.Error.formatMessage(error.message),
      })
    }
  }, [channelId, deleteChannel])

  const handleLeaveChannel = useCallback(async () => {
    try {
      await leaveChannel({ variables: { channelId } })
    } catch (error) {
      showError({
        title: t('common.toastMessage.error.title'),
        message: Utils.Error.formatMessage(error.message),
      })
    }
  }, [channelId, leaveChannel])

  const handleShowMembers = useCallback(() => {
    onShowMembers(channelId)
  }, [channelId, onShowMembers])

  if (!cData) {
    return null
  }

  const muted = cData?.channel?.muted
  const isCreator = viewer?.id === cData?.channel?.creatorId

  const renderSubsection = () => {
    if (!channelId) return null

    return (
      <>
        <Column backgroundColor="userProfile.separator.bg" height={1} mx={5} my={3} width="100%" />

        {isCreator ? (
          <Option
            renderIcon={() => <Icon glyph={trashBinIcon} height={20} width={14} />}
            title={s('button.deleteConversation')}
            onPress={handleDeleteChannel}
          />
        ) : (
          <Option
            renderIcon={() => <Icon glyph={trashBinIcon} height={20} width={14} />}
            title={s('button.leaveConversation')}
            onPress={handleLeaveChannel}
          />
        )}
      </>
    )
  }

  return (
    <ScrollView py={11}>
      <Text color="userProfile.section.color" mb={3} mx={6} semiBold>
        {s('phrase.activities')}
      </Text>

      <Option
        renderIcon={() => <Icon glyph={peopleIcon} height={14} width={22} />}
        title={s('button.groupMembers')}
        onPress={handleShowMembers}
      />

      <Option
        renderIcon={() => <Icon glyph={pencilIcon} size={19} />}
        title={s('button.changeName')}
      />

      <Option
        renderAccessory={() => <Switch value={!muted} onChange={handleNotificationsChange} />}
        renderIcon={() => <Icon glyph={bellIcon} size={20} />}
        title={s('button.notifications')}
      />

      {renderSubsection()}
    </ScrollView>
  )
}

export default UserGroupProfileScreen
