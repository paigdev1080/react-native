import React, { useCallback, useState } from 'react'
import { ApolloCache, useMutation, useQuery } from '@apollo/client'
import { StackScreenProps } from '@react-navigation/stack'

import { bellIcon, blockIcon, pencilIcon, peopleIcon, trashBinIcon } from 'assets/images'

import blockContactMutation from 'graphql/mutations/blockContact.graphql'
import muteChannelMutation from 'graphql/mutations/chat/muteChannel.graphql'
import unmuteChannelMutation from 'graphql/mutations/chat/unmuteChannel.graphql'
import unblockContactMutation from 'graphql/mutations/unblockContact.graphql'
import directChannelQuery from 'graphql/queries/chat/directChannel.graphql'
import userQuery from 'graphql/queries/user.graphql'

import t, { useScopedI18n } from 'services/i18n'
import { showError } from 'services/toast'

import Utils from 'utils'

import { Column, Icon, ScrollView, Switch, Text } from 'components/ui'

import Option from './Option'

type Props = StackScreenProps<Record<string, any | undefined>, string>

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

function UserProfileScreen({ route }: Props) {
  const [blocked, setBlocked] = useState(false)
  const s = useScopedI18n('screen.userProfile')
  const userId = route?.params?.userId

  const { data: uData } = useQuery(userQuery, {
    variables: { id: userId },
  })

  const { data: cData } = useQuery(directChannelQuery, {
    variables: { userId },
  })

  const channelId = cData?.directChannel.id

  const [blockContact] = useMutation(blockContactMutation, {
    onCompleted: () => {
      setBlocked(true)
    },
  })

  const [unblockContact] = useMutation(unblockContactMutation, {
    onCompleted: () => {
      setBlocked(false)
    },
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

  const block = useCallback(async () => {
    try {
      await blockContact({ variables: { userId } })
    } catch (error) {
      showError({
        title: t('common.toastMessage.error.title'),
        message: Utils.Error.formatMessage(error.message),
      })
    }
  }, [userId, blockContact])

  const unblock = useCallback(async () => {
    try {
      await unblockContact({ variables: { userId } })
    } catch (error) {
      showError({
        title: t('common.toastMessage.error.title'),
        message: Utils.Error.formatMessage(error.message),
      })
    }
  }, [userId, unblockContact])

  const mute = useCallback(async () => {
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

  const unmute = useCallback(async () => {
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

  const handleNotificationsChange = useCallback((nextValue) => (nextValue ? unmute() : mute()), [
    mute,
    unmute,
  ])

  if (!uData || !cData) {
    return null
  }

  const nickname = Utils.User.getNickname(uData.user)
  const muted = cData?.directChannel?.muted

  return (
    <ScrollView py={11}>
      <Text color="userProfile.section.color" mb={3} mx={6} semiBold>
        {s('phrase.activities')}
      </Text>

      <Option
        renderIcon={() => <Icon glyph={peopleIcon} height={14} width={22} />}
        title={s('button.createGroup', { nickname })}
      />

      <Option
        renderIcon={() => <Icon glyph={pencilIcon} size={19} />}
        title={s('button.changeNickname')}
      />

      <Option
        renderAccessory={() => <Switch value={!muted} onChange={handleNotificationsChange} />}
        renderIcon={() => <Icon glyph={bellIcon} size={20} />}
        title={s('button.notifications')}
      />

      <Column backgroundColor="userProfile.separator.bg" height={1} mx={5} my={3} width="100%" />

      <Option
        renderIcon={() => <Icon glyph={trashBinIcon} height={20} width={14} />}
        title={s('button.deleteConversation')}
      />

      <Option
        renderIcon={() => <Icon glyph={blockIcon} size={20} />}
        title={blocked ? s('button.unblockContact') : s('button.blockContact')}
        onPress={blocked ? unblock : block}
      />
    </ScrollView>
  )
}

export default UserProfileScreen
