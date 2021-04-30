import React, { useCallback, useState } from 'react'
import { useQuery } from '@apollo/client'

import concat from 'lodash/concat'
import without from 'lodash/without'

import contactsQuery from 'graphql/queries/contacts.graphql'

import List from './List'

function CreateConversationScreen() {
  const [selectedIds, setSelectedIds] = useState<string[]>([])

  const { data } = useQuery(contactsQuery, {
    variables: { limit: 10, sort: { column: 'login', order: 'asc' } },
    fetchPolicy: 'network-only',
  })

  const handleChangeSelection = useCallback((contactId, selected) => {
    setSelectedIds((prevState) =>
      selected ? concat(prevState, contactId) : without(prevState, contactId),
    )
  }, [])

  return (
    <List
      contacts={data?.contacts?.rows || []}
      selectedIds={selectedIds}
      onChangeSelection={handleChangeSelection}
    />
  )
}

export default CreateConversationScreen
