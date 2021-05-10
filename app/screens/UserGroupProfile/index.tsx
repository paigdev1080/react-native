import React, { useCallback } from 'react'
import { ApolloCache, useMutation, useQuery } from '@apollo/client'
import { StackScreenProps } from '@react-navigation/stack'

import { bellIcon, blockIcon, pencilIcon, peopleIcon, trashBinIcon } from 'assets/images'

import blockContactMutation from 'graphql/mutations/blockContact.graphql'
import deleteChannelMutation from 'graphql/mutations/chat/deleteChannel.graphql'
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

type Props = StackScreenProps<Record<string, any | undefined>, string> & {
  onDeleteChannel: () => void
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

const updateBlockedAt = (cache: ApolloCache<any>, contactId: string, blockedAt: string | null) => {
  const id = cache.identify({
    __typename: 'Contact',
    id: contactId,
  })

  cache.modify({
    id,
    fields: { blockedAt: () => blockedAt },
  })
}

function UserGroupProfileScreen({ route, onDeleteChannel }: Props) {
  const s = useScopedI18n('screen.userGroupProfile')
  const channelId = route?.params?.channelId

  return null

  // const { data: uData } = useQuery(userQuery, {
  //   variables: { id: userId },
  // })

  // const { data: cData } = useQuery(directChannelQuery, {
  //   variables: { userId },
  // })

  // const channelId = cData?.directChannel?.id
  // const contactId = uData?.user?.contact?.id
  // const blocked = uData?.user?.contact ? !!uData?.user?.contact?.blockedAt : true

  // const [blockContact] = useMutation(blockContactMutation, {
  //   update: (cache, { data }) => {
  //     updateBlockedAt(cache, contactId, data.blockContact.blockedAt)
  //   },
  // })

  // const [unblockContact] = useMutation(unblockContactMutation, {
  //   update: (cache) => {
  //     updateBlockedAt(cache, contactId, null)
  //   },
  // })

  // const [muteChannel] = useMutation(muteChannelMutation, {
  //   update: (cache, { data }) => {
  //     if (data.muteChannel.ok) {
  //       toggleMuted(cache, channelId, true)
  //     }
  //   },
  // })

  // const [unmuteChannel] = useMutation(unmuteChannelMutation, {
  //   update: (cache, { data }) => {
  //     if (data.unmuteChannel.ok) {
  //       toggleMuted(cache, channelId, false)
  //     }
  //   },
  // })

  // const [deleteChannel] = useMutation(deleteChannelMutation, {
  //   update: (cache, { data }) => {
  //     if (data.deleteChannel.ok) {
  //       onDeleteChannel()
  //     }
  //   },
  // })

  // const handleBlock = useCallback(async () => {
  //   try {
  //     await blockContact({ variables: { userId } })
  //   } catch (error) {
  //     showError({
  //       title: t('common.toastMessage.error.title'),
  //       message: Utils.Error.formatMessage(error.message),
  //     })
  //   }
  // }, [userId, blockContact])

  // const handleUnblock = useCallback(async () => {
  //   try {
  //     await unblockContact({ variables: { userId } })
  //   } catch (error) {
  //     showError({
  //       title: t('common.toastMessage.error.title'),
  //       message: Utils.Error.formatMessage(error.message),
  //     })
  //   }
  // }, [userId, unblockContact])

  // const handleMute = useCallback(async () => {
  //   try {
  //     await muteChannel({
  //       variables: { channelId },
  //       optimisticResponse: () => ({
  //         muteChannel: {
  //           __typename: 'Result',
  //           ok: true,
  //         },
  //       }),
  //     })
  //   } catch (error) {
  //     showError({
  //       title: t('common.toastMessage.error.title'),
  //       message: Utils.Error.formatMessage(error.message),
  //     })
  //   }
  // }, [channelId, muteChannel])

  // const handleUnmute = useCallback(async () => {
  //   try {
  //     await unmuteChannel({
  //       variables: { channelId },
  //       optimisticResponse: () => ({
  //         unmuteChannel: {
  //           __typename: 'Result',
  //           ok: true,
  //         },
  //       }),
  //     })
  //   } catch (error) {
  //     showError({
  //       title: t('common.toastMessage.error.title'),
  //       message: Utils.Error.formatMessage(error.message),
  //     })
  //   }
  // }, [channelId, unmuteChannel])

  // const handleNotificationsChange = useCallback(
  //   (nextValue) => (nextValue ? handleUnmute() : handleMute()),
  //   [handleMute, handleUnmute],
  // )

  // const handleDeleteChannel = useCallback(async () => {
  //   try {
  //     await deleteChannel({ variables: { channelId } })
  //   } catch (error) {
  //     showError({
  //       title: t('common.toastMessage.error.title'),
  //       message: Utils.Error.formatMessage(error.message),
  //     })
  //   }
  // }, [channelId, deleteChannel])

  // if (!uData || !cData) {
  //   return null
  // }

  // const nickname = Utils.User.getNickname(uData.user)
  // const muted = cData?.directChannel?.muted

  // return (
  //   <ScrollView py={11}>
  //     <Text color="userProfile.section.color" mb={3} mx={6} semiBold>
  //       {s('phrase.activities')}
  //     </Text>

  //     <Option
  //       renderIcon={() => <Icon glyph={peopleIcon} height={14} width={22} />}
  //       title={s('button.createGroup', { nickname })}
  //     />

  //     <Option
  //       renderIcon={() => <Icon glyph={pencilIcon} size={19} />}
  //       title={s('button.changeNickname')}
  //     />

  //     <Option
  //       renderAccessory={() => <Switch value={!muted} onChange={handleNotificationsChange} />}
  //       renderIcon={() => <Icon glyph={bellIcon} size={20} />}
  //       title={s('button.notifications')}
  //     />

  //     <Column backgroundColor="userProfile.separator.bg" height={1} mx={5} my={3} width="100%" />

  //     {!!channelId && (
  //       <Option
  //         renderIcon={() => <Icon glyph={trashBinIcon} height={20} width={14} />}
  //         title={s('button.deleteConversation')}
  //         onPress={handleDeleteChannel}
  //       />
  //     )}

  //     {!blocked && (
  //       <Option
  //         renderIcon={() => <Icon glyph={blockIcon} size={20} />}
  //         title={blocked ? s('button.unblockContact') : s('button.blockContact')}
  //         onPress={blocked ? handleUnblock : handleBlock}
  //       />
  //     )}
  //   </ScrollView>
  // )
}

export default UserGroupProfileScreen
