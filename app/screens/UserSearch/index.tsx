import React, { useEffect, useState } from 'react'
import { useQuery } from '@apollo/client'
import { useNavigation } from '@react-navigation/native'
import { StackScreenProps } from '@react-navigation/stack'

import usersQuery from 'graphql/queries/users.graphql'

import List from './List'

type Props = StackScreenProps<Record<string, any | undefined>, string>

function UserSearch(props: Props) {
  const [value, setValue] = useState('')
  const navigation = useNavigation()
  const { data } = useQuery(usersQuery, {
    variables: {
      search: value,
      limit: 10,
      sort: {
        column: 'login',
        order: 'asc',
      },
    },
    skip: value === '',
  })

  useEffect(() => {
    navigation.setOptions({
      onSearchChange: (nextValue: string) => {
        setValue(nextValue)
      },
    })
  }, [navigation])

  return <List users={data?.users?.rows || []} />
}

export default UserSearch
