import React, { useCallback, useEffect, useState } from 'react'
import { useQuery } from '@apollo/client'
import { useNavigation } from '@react-navigation/native'

import concat from 'lodash/concat'
import isEmpty from 'lodash/isEmpty'
import without from 'lodash/without'

import contactsQuery from 'graphql/queries/contacts.graphql'

import { useScopedI18n } from 'services/i18n'

import { SelectableContactList } from 'components/blocks'
import { Column } from 'components/ui'

type Props = {
  onSelectMembers: (members: string[]) => void
  membersLimit: number
}

function CreateGroupMembersScreen({ onSelectMembers, membersLimit }: Props) {
  const [selectedIds, setSelectedIds] = useState<string[]>([])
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
    navigation.setOptions({
      description:
        selectedIds.length > 0
          ? s('phrase.newGroupMembers', { count: selectedIds.length, membersLimit })
          : s('phrase.newGroupBoundaries', { membersLimit }),
    })
  }, [membersLimit, navigation, selectedIds, s])

  return (
    <Column stretch>
      <SelectableContactList
        contacts={data?.contacts?.rows || []}
        pb={!isEmpty(selectedIds) ? 120 : 0}
        selectedIds={selectedIds}
        selectable
        onContactToggleSelection={handleContactToggleSelection}
      />
    </Column>
  )
}

export default CreateGroupMembersScreen
