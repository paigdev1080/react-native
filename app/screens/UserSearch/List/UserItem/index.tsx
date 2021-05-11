import React, { useCallback } from 'react'
import { useMutation } from '@apollo/client'

import inviteUserByIdMutation from 'graphql/mutations/inviteUserById.graphql'

import t from 'services/i18n'
import { showError } from 'services/toast'

import Utils from 'utils'

import { UserImage } from 'components/blocks'
import { Button, Text } from 'components/ui'

import { Container, Details } from './styles'

type Props = {
  first: boolean
  user: Api.User
  onInvite: (userId: string) => void
  onPress: (user: Api.User) => void
}

function UserListItem({ user, first, onPress, onInvite }: Props) {
  const [inviteUserById] = useMutation(inviteUserByIdMutation, {
    update: (cache, { data }) => {
      if (data.inviteUserById.ok) {
        onInvite(user.id)
      }
    },
  })

  const hasStatus = !!user.profile.statusMessage
  const nickname = Utils.User.getNickname(user)

  const handlePress = useCallback(() => {
    onPress(user)
  }, [user, onPress])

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
      return null
    }

    if (user.invite) {
      return <Button ml={4} title="Invited" disabled secondary small />
    }

    return <Button ml={4} title="Add Contact" secondary small onPress={handleAddContact} />
  }

  return (
    <Container first={first} px={5} onPress={handlePress}>
      <UserImage
        image={user.profile?.avatar?.medium?.url}
        label={nickname}
        labelColorString={user.id}
        size={50}
      />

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
