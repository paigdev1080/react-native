import React from 'react'

import { Text } from 'components/ui'

import { Avatar, Container, Details } from './styles'

type Props = {
  user: Api.User
}

function UserListItem({ user }: Props) {
  const hasStatus = !!user.profile.statusMessage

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
    </Container>
  )
}

export default UserListItem
