import React from 'react'
import { useQuery } from '@apollo/client'

import contactsQuery from 'graphql/queries/contacts.graphql'

import { Button, Column } from 'components/ui'

import { Footer } from './styles'

function MyContacts() {
  // const { data } = useQuery(contactsQuery)

  // console.log({ contacts: data })

  return (
    <Column stretch>
      <Footer p={5}>
        <Button title="Invite friend" />
      </Footer>
    </Column>
  )
}

export default MyContacts
