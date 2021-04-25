import React, { useCallback, useMemo } from 'react'
import { useApolloClient, useQuery } from '@apollo/client'

import reject from 'lodash/reject'

import contactsQuery from 'graphql/queries/contacts.graphql'
import invitesQuery from 'graphql/queries/invites.graphql'

import { Button, Column } from 'components/ui'

import List from './List'
import { Footer } from './styles'

const getInvitesQuery = () => ({
  query: invitesQuery,
  variables: {
    limit: 100,
    sort: {
      column: 'createdAt',
      order: 'desc',
    },
  },
})

const getContactsQuery = () => ({
  query: contactsQuery,
  variables: {
    limit: 10,
  },
})

function MyContacts() {
  const client = useApolloClient()
  const iQuery = useMemo(() => getInvitesQuery(), [])
  const cQuery = useMemo(() => getContactsQuery(), [])

  const { data: cData } = useQuery(cQuery.query, {
    variables: cQuery.variables,
  })

  const { data: iData } = useQuery(iQuery.query, {
    variables: iQuery.variables,
  })

  const handleInviteRemove = useCallback(
    (inviteId) => {
      const data = client.readQuery(iQuery)

      if (!data) {
        return
      }

      const rows = reject(data.invites?.rows, { id: inviteId })
      client.writeQuery({ ...iQuery, data: { invites: { ...data.invites, rows } } })
    },
    [iQuery, client],
  )

  return (
    <Column stretch>
      <List
        contacts={cData?.contacts?.rows || []}
        invites={iData?.invites?.rows || []}
        onInviteAccept={handleInviteRemove}
        onInviteReject={handleInviteRemove}
      />

      <Footer p={5}>
        <Button title="Invite friend" />
      </Footer>
    </Column>
  )
}

export default MyContacts
