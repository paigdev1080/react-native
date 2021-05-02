import React from 'react'

import { personSecondaryIcon } from 'assets/images'

import Utils from 'utils'

import { UserImage } from 'components/blocks'
import { Icon, Row, Text } from 'components/ui'

import { ChevronIcon, Container } from './styles'

type Props = {
  contact?: Api.Contact
  title?: string
  onPress?: () => void
}

function SendCoinsScreenChooseContactButton({ contact, title, onPress }: Props) {
  const nickname = Utils.User.getNickname(contact?.user || {})

  return (
    <Container onPress={onPress}>
      {contact ? (
        <Row alignCenter>
          <UserImage label={nickname} size={32} />
          <Text ml={3} numberOfLines={1} semiBold>
            {nickname}
          </Text>
        </Row>
      ) : (
        <Row>
          <Icon glyph={personSecondaryIcon} size={21} />
          {!!title && <Text ml={5}>{title}</Text>}
        </Row>
      )}

      <ChevronIcon />
    </Container>
  )
}

SendCoinsScreenChooseContactButton.defaultProps = {
  contact: undefined,
  title: undefined,
  onPress: undefined,
}

export default SendCoinsScreenChooseContactButton
