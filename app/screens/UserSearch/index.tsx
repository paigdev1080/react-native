import React, { useEffect } from 'react'
import { useQuery } from '@apollo/client'
import { useNavigation } from '@react-navigation/core'
import { StackScreenProps } from '@react-navigation/stack'

import usersQuery from 'graphql/queries/users.graphql'

type Props = StackScreenProps<Record<string, any | undefined>, string>

function UserSearch(props: Props) {
  const navigation = useNavigation()

  const { data } = useQuery(usersQuery, {
    variables: {
      search: 'iamse',
    },
  })

  useEffect(() => {
    navigation.setOptions({
      onSearchChange: (value) => {
        console.log({ value })
      },
    })
  }, [navigation])

  return null
}

export default UserSearch
