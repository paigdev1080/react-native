import React, { useCallback, useEffect, useState } from 'react'
import { useMutation, useQuery } from '@apollo/client'
import { useNavigation } from '@react-navigation/native'

import concat from 'lodash/concat'
import isEmpty from 'lodash/isEmpty'
import map from 'lodash/map'
import without from 'lodash/without'

import { channelIcon, listSelectionIcon } from 'assets/images'

import createChannelMutation from 'graphql/mutations/chat/createChannel.graphql'
import contactsQuery from 'graphql/queries/contacts.graphql'

import { Routes } from 'constants/navigation'
import { ChatChannelKind } from 'constants/values'

import t, { useScopedI18n } from 'services/i18n'
import { SafeAreaView } from 'services/safeArea'
import { showError } from 'services/toast'

import Utils from 'utils'

import { SelectableContactList } from 'components/blocks'
import { Button, Column, HeaderButton, Icon, Text } from 'components/ui'

import { Container, Footer, MenuButton } from './styles'

type Props = {
  onOpenConversation: (channel: Api.ChatChannel) => void
}
function CreateConversationScreen({ onOpenConversation }: Props) {
  const [kind, setKind] = useState(ChatChannelKind.Direct)
  const [selectedIds, setSelectedIds] = useState<string[]>([])
  const s = useScopedI18n('screen.createConversation')
  const navigation = useNavigation()
  const selectable = kind === ChatChannelKind.Group

  const [createChannel] = useMutation(createChannelMutation, {
    onCompleted: (data) => {
      onOpenConversation(data.createChannel)
    },
  })

  const { data } = useQuery(contactsQuery, {
    variables: { limit: 10, sort: { column: 'login', order: 'asc' } },
    fetchPolicy: 'cache-and-network',
  })

  const openConversation = useCallback(
    async (usersIds) => {
      try {
        await createChannel({
          variables: {
            kind,
            name: null,
            participants: map(usersIds, (userId) => ({ userId })),
          },
        })
      } catch (error) {
        showError({
          title: t('common.toastMessage.error.title'),
          message: Utils.Error.formatMessage(error.message),
        })
      }
    },
    [kind, createChannel],
  )

  const handleContactPress = useCallback(
    (contact: Api.Contact) => {
      openConversation([contact.user.id])
    },
    [openConversation],
  )

  const handleContactToggleSelection = useCallback((contact: Api.Contact, selected: boolean) => {
    setSelectedIds((prevState) =>
      selected ? concat(prevState, contact.user.id) : without(prevState, contact.user.id),
    )
  }, [])

  const toggleMode = useCallback(() => {
    setKind((prevState) =>
      prevState === ChatChannelKind.Direct ? ChatChannelKind.Group : ChatChannelKind.Direct,
    )
  }, [])

  useEffect(() => {
    navigation.setOptions({
      title: selectable ? s('phrase.newGroup') : s('phrase.newMessage'),
      description: selectable ? s('phrase.contact', { count: selectedIds.length }) : '',

      renderAccessory: ({ tintColor, activeTintColor }) => {
        const color = selectable ? activeTintColor : tintColor

        return (
          // TODO: margin hotfix for RichText header layout
          <HeaderButton mt={2} onPress={toggleMode}>
            <Icon glyph={listSelectionIcon} height={12} tintColor={color} width={18} />
          </HeaderButton>
        )
      },
    })
  }, [selectedIds, selectable, navigation, s, toggleMode])

  const handleCreate = useCallback(() => {
    openConversation(selectedIds)
  }, [selectedIds, openConversation])

  const handleCreateChannel = useCallback(() => {
    navigation.navigate(Routes.CreateChannel)
  }, [navigation])

  return (
    <Column stretch>
      <Column>
        {/* TODO: disabled for now. need to put it back during redesign */}
        {/* <MenuButton px={5}> */}
        {/*  <Icon glyph={groupIcon} size={18} /> */}
        {/*  <Text fontSize={2} ml={4} semiBold> */}
        {/*    New Group */}
        {/*  </Text> */}
        {/* </MenuButton> */}
        <MenuButton px={5} onPress={handleCreateChannel}>
          <Icon glyph={channelIcon} size={18} />
          <Text fontSize={2} ml={4} semiBold>
            New Channel
          </Text>
        </MenuButton>
      </Column>

      <Container pb={3} pl={5} pt={3}>
        <Text>All Contact</Text>
      </Container>

      <SelectableContactList
        contacts={data?.contacts?.rows || []}
        pb={selectable && !isEmpty(selectedIds) ? 120 : 0}
        selectable={selectable}
        selectedIds={selectedIds}
        onContactPress={handleContactPress}
        onContactToggleSelection={handleContactToggleSelection}
      />

      {selectable && !isEmpty(selectedIds) && (
        <Footer p={5}>
          <SafeAreaView bottom>
            <Button title={s('button.create')} onPress={handleCreate} />
          </SafeAreaView>
        </Footer>
      )}
    </Column>
  )
}

export default CreateConversationScreen
