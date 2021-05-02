import React from 'react'

import Utils from 'utils'

import { UserImage } from 'components/blocks'
import { Column, Row } from 'components/ui'

import { Container, Content, Description, Details, Letter, Title } from './styles'

type Props = {
  contact: Api.Contact
  first: boolean
  letter?: string | null
}

function ContactItem({ contact, letter, first }: Props) {
  const hasStatus = !!contact.user.profile.statusMessage
  const nickname = Utils.User.getNickname(contact.user)

  return (
    <Container>
      <Column pl={4} pt={3} width="50px">
        {letter ? (
          <Letter fontSize={2} semiBold>
            {letter}
          </Letter>
        ) : null}
      </Column>

      <Content first={first} pr={6}>
        <UserImage label={nickname} labelColorString={nickname} size={50} />

        <Details hasStatus={hasStatus} ml={4}>
          <Row alignCenter>
            <Title fontSize={2} numberOfLines={1} bold>
              {nickname}
            </Title>

            {/* <ActivityIndicator ml={2} online /> */}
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
