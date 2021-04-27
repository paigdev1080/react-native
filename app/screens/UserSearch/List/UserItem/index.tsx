import React, { useCallback } from 'react'
import { useMutation } from '@apollo/client'

import inviteUserByIdMutation from 'graphql/mutations/inviteUserById.graphql'

import t from 'services/i18n'
import { showError } from 'services/toast'

import Utils from 'utils'

import { Button, Text } from 'components/ui'

import { Avatar, Container, Details } from './styles'

type Props = {
  user: Api.User
  onInvite: (userId: string) => void
}

function UserListItem({ user, onInvite }: Props) {
  const [inviteUserById] = useMutation(inviteUserByIdMutation, {
    update: (cache, { data }) => {
      if (data.inviteUserById.ok === false) {
        return
      }

      onInvite(user.id)
    },
  })

  const hasStatus = !!user.profile.statusMessage

  const handleAddContact = useCallback(async () => {
    try {
      await inviteUserById({ variables: { userId: user.id } })
    } catch (error) {
      showError({
        title: t('common.toastMessage.error.title'),
        message: Utils.Error.formatMessage(error.message),
      })
    }
  }, [user.id, inviteUserById])

  const renderContactButton = () => {
    if (user.contact) {
      return <Button ml={4} title="Chat" />
    }

    if (user.invite) {
      return <Button ml={4} title="Invited" disabled />
    }

    return <Button ml={4} title="Add Contact" onPress={handleAddContact} />
  }

  return (
    <Container px={5}>
      <Avatar />

      <Details hasStatus={hasStatus} ml={4}>
        <Text fontSize={2} numberOfLines={1} bold>
          {user.login}
        </Text>

        {hasStatus && (
          <Text color="textDescription" numberOfLines={1}>
            {user.profile.statusMessage}
          </Text>
        )}
      </Details>

      {renderContactButton()}
    </Container>
  )
}

export default UserListItem
