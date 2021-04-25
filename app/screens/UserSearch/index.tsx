import React, { useCallback, useEffect, useMemo, useState } from 'react'
import { useApolloClient, useQuery } from '@apollo/client'
import { useNavigation } from '@react-navigation/native'
import { DateTime } from 'luxon'

import map from 'lodash/map'

import usersQuery from 'graphql/queries/users.graphql'

import Utils from 'utils'

import List from './List'

const getUsersQuery = (value: string) => ({
  query: usersQuery,
  variables: {
    search: value,
    limit: 10,
    sort: {
      column: 'login',
      order: 'asc',
    },
  },
})

function UserSearch() {
  const [value, setValue] = useState('')
  const client = useApolloClient()
  const navigation = useNavigation()
  const uQuery = useMemo(() => getUsersQuery(value), [value])

  const { data } = useQuery(uQuery.query, {
    variables: uQuery.variables,
    fetchPolicy: 'cache-and-network',
    skip: value === '',
  })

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
      onSearchChange: (nextValue: string) => {
        setValue(nextValue)
      },
    })
  }, [navigation])

  return <List users={data?.users?.rows || []} onUserInvite={handleUserInvite} />
}

export default UserSearch
