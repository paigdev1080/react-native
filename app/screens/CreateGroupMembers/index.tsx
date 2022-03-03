import React, { useCallback, useEffect, useState } from 'react'
import { useQuery } from '@apollo/client'
import { useNavigation } from '@react-navigation/native'

import concat from 'lodash/concat'
import isEmpty from 'lodash/isEmpty'
import without from 'lodash/without'

import { chevronRightIcon } from 'assets/images'

import contactsQuery from 'graphql/queries/contacts.graphql'

import { CHAT_MEMBERS_LIMIT } from 'constants/values'

import { useScopedI18n } from 'services/i18n'

import { FloatingButton, SelectableContactList, SelectedContacts } from 'components/blocks'
import { Column, Icon } from 'components/ui'

type Props = {
  onSelectMembers?: (members: Api.Contact[]) => void
}

function CreateGroupMembersScreen({ onSelectMembers }: Props) {
  const [selectedIds, setSelectedIds] = useState<string[]>([])
  const [chosenContacts, setChosenContacts] = useState<Api.Contact[]>([])

  const s = useScopedI18n('screen.createConversation')
  const navigation = useNavigation()

  const { data } = useQuery(contactsQuery, {
    variables: { limit: 10, sort: { column: 'login', order: 'asc' } },
    fetchPolicy: 'cache-and-network',
  })

  const handleContactToggleSelection = useCallback((contact: Api.Contact, selected: boolean) => {
    setSelectedIds((prevState) =>
      selected ? concat(prevState, contact.user.id) : without(prevState, contact.user.id),
    )
  }, [])

  useEffect(() => {
    const newChosenContacts: Api.Contact[] = []
    data?.contacts?.rows.forEach((row) => {
      if (selectedIds.indexOf(row.user?.id) !== -1) {
        newChosenContacts.push(row)
      }
    })
    setChosenContacts(newChosenContacts)
  }, [data, selectedIds])

  useEffect(() => {
    navigation.setOptions({
      description: !isEmpty(selectedIds)
        ? s('phrase.newGroupMembers', {
            count: selectedIds.length,
            membersLimit: CHAT_MEMBERS_LIMIT,
          })
        : s('phrase.newGroupBoundaries', { membersLimit: CHAT_MEMBERS_LIMIT }),
    })
  }, [navigation, selectedIds, s])

  const handleCreateGroup = useCallback(() => {
    onSelectMembers?.(chosenContacts)
  }, [onSelectMembers, chosenContacts])

  return (
    <Column stretch>
      <Column mt={5} px={5}>
        <SelectedContacts contacts={chosenContacts} />
      </Column>
      <SelectableContactList
        contacts={data?.contacts?.rows || []}
        pb={!isEmpty(selectedIds) ? 120 : 0}
        selectedIds={selectedIds}
        selectable
        onContactToggleSelection={handleContactToggleSelection}
      />

      {!isEmpty(selectedIds) && (
        <FloatingButton
          bottom={9}
          icon={({ tintColor }) => (
            <Icon glyph={chevronRightIcon} height={16} tintColor={tintColor} width={9} />
          )}
          right={5}
          onPress={handleCreateGroup}
        />
      )}
    </Column>
  )
}

export default CreateGroupMembersScreen
