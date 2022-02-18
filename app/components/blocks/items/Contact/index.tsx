import React, { useCallback } from 'react'
import { pick } from '@styled-system/props'

import Utils from 'utils'

import { UserImage } from 'components/blocks'
import { Column, Row } from 'components/ui'

import { Container, Content, Description, Details, Letter, Title } from './styles'

type Props = {
  contact: Api.Contact
  first: boolean
  letter?: string | null
  withLetter?: boolean
  containerProps?: Record<string, any>
  contentProps?: Record<string, any>
  onPress: (contact: Api.Contact) => void
}

function ContactItem({
  contact,
  letter,
  first,
  withLetter,
  onPress,
  contentProps,
  ...restProps
}: Props) {
  const hasStatus = !!contact.user.profile.statusMessage
  const nickname = Utils.User.getNickname(contact.user)

  const handlePress = useCallback(() => {
    onPress(contact)
  }, [contact, onPress])

  return (
    <Container {...pick(restProps)}>
      {withLetter && (
        <Column pl={4} pt={3} width={50}>
          {letter ? (
            <Letter fontSize={2} semiBold>
              {letter}
            </Letter>
          ) : null}
        </Column>
      )}

      <Content {...contentProps} first={first} onPress={handlePress}>
        <UserImage
          image={contact.user.profile?.avatar?.medium?.url}
          label={nickname}
          labelColorString={contact.user.id}
          size={50}
        />

        <Details hasStatus={hasStatus} ml={4}>
          <Row alignCenter>
            <Title fontSize={2} numberOfLines={1} semiBold>
              {nickname}
            </Title>
          </Row>

          {hasStatus && (
            <Description numberOfLines={1}>{contact.user.profile.statusMessage}</Description>
          )}
        </Details>
      </Content>
    </Container>
  )
}

export default ContactItem
