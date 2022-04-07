import React, { useCallback, useEffect } from 'react'
import { useMutation, useQuery } from '@apollo/client'
import { useNavigation } from '@react-navigation/native'

import map from 'lodash/map'

import { channelIcon, groupIcon, searchIcon } from 'assets/images'

import createChannelMutation from 'graphql/mutations/chat/createChannel.graphql'
import contactsQuery from 'graphql/queries/contacts.graphql'

import { ChatChannelKind } from 'constants/values'

import t, { useScopedI18n } from 'services/i18n'
import { showError } from 'services/toast'

import Utils from 'utils'

import { SelectableContactList, SeparationTextLine } from 'components/blocks'
import { Column, HeaderButton, Icon } from 'components/ui'

import MenuButton from './MenuButton'

type Props = {
  onOpenConversation?: (channel: Api.ChatChannel) => void
  onCreateChannel?: () => void
  onCreateGroup?: () => void
  onSearch?: () => void
}

function CreateConversationScreen({
  onOpenConversation,
  onCreateChannel,
  onCreateGroup,
  onSearch,
}: Props) {
  const s = useScopedI18n('screen.createConversation')
  const navigation = useNavigation()

  const [createChannel] = useMutation(createChannelMutation)

  const { data } = useQuery(contactsQuery, {
    variables: { limit: 10, sort: { column: 'login', order: 'asc' } },
    fetchPolicy: 'cache-and-network',
  })

  const openConversation = useCallback(
    async (usersIds) => {
      try {
        const result = await createChannel({
          variables: {
            kind: ChatChannelKind.Direct,
            name: null,
            participants: map(usersIds, (userId) => ({ userId })),
          },
        })
        if (result?.data?.createChannel) {
          onOpenConversation?.(result.data.createChannel as Api.ChatChannel)
        }
      } catch (error: any) {
        showError({
          title: t('common.toastMessage.error.title'),
          message: Utils.Error.formatMessage(error.message),
        })
      }
    },
    [createChannel, onOpenConversation],
  )

  const handleContactPress = useCallback(
    (contact: Api.Contact) => {
      openConversation([contact.user.id])
    },
    [openConversation],
  )

  useEffect(() => {
    navigation.setOptions({
      title: s('phrase.newMessage'),
      renderAccessory: ({ tintColor }) => (
        // TODO: margin hotfix for RichText header layout
        // TODO: looks like we don't need this button
        <HeaderButton mt={2} onPress={onSearch}>
          <Icon glyph={searchIcon} height={12} tintColor={tintColor} width={18} />
        </HeaderButton>
      ),
    })
  }, [navigation, s, onSearch])

  return (
    <Column stretch>
      <Column py={4}>
        <MenuButton
          icon={groupIcon}
          iconSize={18}
          text={s('phrase.newGroup')}
          onPress={onCreateGroup}
        />
        <MenuButton
          icon={channelIcon}
          iconSize={18}
          text={s('phrase.newChannel')}
          onPress={onCreateChannel}
        />
      </Column>

      <SeparationTextLine text="All Contacts" />

      <SelectableContactList
        contacts={data?.contacts?.rows || []}
        onContactPress={handleContactPress}
      />
    </Column>
  )
}

export default CreateConversationScreen
