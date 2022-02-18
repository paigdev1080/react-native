import React, { memo, useMemo } from 'react'
import { pick } from '@styled-system/props'

import { arePropsEqual } from 'services/data'

import Utils from 'utils'

import UserImage from 'components/blocks/UserImage'
import { Button, Column, Text } from 'components/ui'

import { Container, ContainerProps } from './styles'

type Props = ContainerProps & {
  item: Api.User
  onAddToContacts?: () => void
  onPress?: () => void
}

function UserContactItem({ item, onPress, onAddToContacts, ...rest }: Props) {
  const nickname = Utils.User.getNickname(item)
  const statusMessage = item.profile?.statusMessage
  const hasStatus = !!statusMessage

  const actions = useMemo(() => {
    if (item.contact) return null

    if (item.invite) {
      return <Button ml={4} title="Invited" disabled secondary small />
    }

    return <Button ml={4} title="Add Contact" secondary small onPress={onAddToContacts} />
  }, [item.contact, item.invite, onAddToContacts])

  return (
    <Container {...pick(rest)} onPress={onPress}>
      <UserImage
        image={item.profile?.avatar?.medium?.url}
        label={nickname}
        labelColorString={item.id}
        size={50}
      />

      <Column ml={5} py={5} justifyCenter stretch>
        <Column height="50px" justifyCenter>
          <Text fontSize={2} numberOfLines={1} semiBold>
            {nickname}
          </Text>

          {hasStatus && (
            <Text color="textDescription" mt={1} numberOfLines={1}>
              {statusMessage}
            </Text>
          )}
        </Column>
      </Column>

      {actions}
    </Container>
  )
}

export default memo(
  UserContactItem,
  arePropsEqual<Props>(['onPress', 'onAddToContacts']),
)
