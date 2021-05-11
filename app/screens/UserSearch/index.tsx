import React, { useCallback, useEffect, useMemo, useState } from 'react'
import { useApolloClient, useQuery } from '@apollo/client'
import { useNavigation } from '@react-navigation/native'
import { DateTime } from 'luxon'

import map from 'lodash/map'

import contactsQuery from 'graphql/queries/contacts.graphql'
import usersQuery from 'graphql/queries/users.graphql'

import Utils from 'utils'

import { SearchInput } from 'components/blocks'

import List from './List'

function UserSearchScreen() {
  const [value, setValue] = useState('')
  const client = useApolloClient()
  const navigation = useNavigation()

  const uQuery = useMemo(
    () => ({
      query: usersQuery,
      variables: {
        search: value,
        limit: 3,
        sort: {
          column: 'login',
          order: 'asc',
        },
      },
    }),
    [value],
  )

  const cQuery = useMemo(
    () => ({
      query: contactsQuery,
      variables: {
        limit: 20,
        search: value,
        sort: {
          column: 'login',
          order: 'asc',
        },
      },
    }),
    [value],
  )

  const { data: uData } = useQuery(uQuery.query, {
    variables: uQuery.variables,
    fetchPolicy: 'network-only',
    skip: value === '',
  })

  const { data: cData } = useQuery(cQuery.query, {
    variables: cQuery.variables,
    fetchPolicy: 'network-only',
    skip: value === '',
  })

  const handleContactPress = useCallback((contact: Api.Contact) => {
    console.log({ contact })
  }, [])

  const handleUserPress = useCallback((user: Api.User) => {
    console.log({ user })
  }, [])

  const handleUserInvite = useCallback(
    (userId) => {
      const usersData = client.readQuery(uQuery)

      if (!usersData) {
        return
      }

      const rows = map(usersData.users?.rows, (row) => {
        if (row.id !== userId) return row

        return {
          ...row,
          invite: {
            id: Utils.String.uuidv4(),
            createdAt: DateTime.utc().toISO(),
            invitedUserId: userId,
          },
        }
      })

      client.writeQuery({ ...uQuery, data: { users: { ...usersData.users, rows } } })
    },
    [uQuery, client],
  )

  useEffect(() => {
    navigation.setOptions({
      renderContent: () => (
        <SearchInput
          format={Utils.String.noSpaces}
          placeholder="Search by ID" // TODO: localize
          stretch
          onChange={(nextValue: string) => {
            setValue(nextValue)
          }}
        />
      ),
    })
  }, [navigation])

  return (
    <List
      contacts={cData?.contacts?.rows || []}
      users={uData?.users?.rows || []}
      onContactPress={handleContactPress}
      onUserInvite={handleUserInvite}
      onUserPress={handleUserPress}
    />
  )
}

export default UserSearchScreen
