import React, { useCallback, useEffect, useMemo, useState } from 'react'
import { useApolloClient, useMutation, useQuery } from '@apollo/client'
import { useNavigation } from '@react-navigation/native'
import { StackScreenProps } from '@react-navigation/stack'
import { DateTime } from 'luxon'

import isEmpty from 'lodash/isEmpty'
import map from 'lodash/map'

import inviteUserByIdMutation from 'graphql/mutations/inviteUserById.graphql'
import contactsQuery from 'graphql/queries/contacts.graphql'
import usersQuery from 'graphql/queries/users.graphql'

import t, { useScopedI18n } from 'services/i18n'
import { showError } from 'services/toast'

import Utils from 'utils'

import { SearchInput, SectionalContactList, SectionItem, UserContactList } from 'components/blocks'

type Props = StackScreenProps<Record<string, any | undefined>, string> & {
  route: {
    params?: {
      referrer?: string
    }
  }
  // TODO: this `referrer` approach should not exist
  onPick?: (data: { user: Api.User } | { contact: Api.Contact }, referrer?: string) => void
}

function UserSearchScreen({ route, onPick }: Props) {
  const [value, setValue] = useState('')
  const client = useApolloClient()
  const navigation = useNavigation()
  const referrer = route.params?.referrer
  const s = useScopedI18n('screen.userSearch')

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

  const [inviteUserById] = useMutation(inviteUserByIdMutation)

  const handleContactPress = useCallback(
    (contact: Api.Contact) => {
      onPick?.({ contact }, referrer)
    },
    [referrer, onPick],
  )

  const handleUserPress = useCallback(
    (user: Api.User) => {
      onPick?.({ user }, referrer)
    },
    [referrer, onPick],
  )

  const handleUserInvited = useCallback(
    (user: Api.User) => {
      const usersData = client.readQuery(uQuery)

      if (!usersData) {
        return
      }

      const rows = map(usersData.users?.rows, (row) => {
        if (row.id !== user.id) return row

        return {
          ...row,
          invite: {
            id: Utils.String.uuidv4(),
            createdAt: DateTime.utc().toISO(),
            invitedUserId: user.id,
          },
        }
      })

      client.writeQuery({ ...uQuery, data: { users: { ...usersData.users, rows } } })
    },
    [uQuery, client],
  )

  const handleUserInvite = useCallback(
    async (user: Api.User) => {
      try {
        const { data } = await inviteUserById({ variables: { userId: user.id } })

        if (data.inviteUserById.ok) {
          handleUserInvited(user)
        }
      } catch (error: any) {
        showError({
          title: t('common.toastMessage.error.title'),
          message: Utils.Error.formatMessage(error.message),
        })
      }
    },
    [inviteUserById, handleUserInvited],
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

  const listHeader = useMemo(() => {
    if (isEmpty(uData?.users?.rows)) {
      return null
    }

    return (
      <UserContactList
        ListFooterComponent={<SectionItem px={5} title={s('phrase.contacts')} />}
        ListHeaderComponent={<SectionItem px={5} title={s('phrase.globalSearch')} />}
        scrollEnabled={false}
        users={uData?.users?.rows}
        onUserAddToContacts={handleUserInvite}
        onUserPress={handleUserPress}
      />
    )
  }, [uData?.users?.rows, s, handleUserPress, handleUserInvite])

  return (
    <SectionalContactList
      ListHeaderComponent={listHeader}
      contacts={cData?.contacts?.rows}
      onContactPress={handleContactPress}
    />
  )
}

export default UserSearchScreen
