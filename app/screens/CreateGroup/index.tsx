import React from 'react'
import { useQuery } from '@apollo/client'
import { useNavigation } from '@react-navigation/native'

import contactsQuery from 'graphql/queries/contacts.graphql'

import { useScopedI18n } from 'services/i18n'

import { SelectableContactList } from 'components/blocks'
import { Column } from 'components/ui'

type Props = {
  onComplete: (channel?: Api.ChatChannel) => void
}

function CreateGroupScreen({ onComplete }: Props) {
  const s = useScopedI18n('screen.createConversation')
  const navigation = useNavigation()

  const { data } = useQuery(contactsQuery, {
    variables: { limit: 10, sort: { column: 'login', order: 'asc' } },
    fetchPolicy: 'cache-and-network',
  })

  return (
    <Column stretch>
      <SelectableContactList contacts={data?.contacts?.rows || []} selectable={false} />
    </Column>
  )
}

export default CreateGroupScreen
