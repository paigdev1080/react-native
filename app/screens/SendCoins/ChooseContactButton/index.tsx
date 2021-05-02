import React from 'react'

import { personSecondaryIcon } from 'assets/images'

import { Icon, Row, Text } from 'components/ui'

import { ChevronIcon, Container } from './styles'

type Props = {
  title?: string
  onPress?: () => void
}

function SendCoinsScreenChooseContactButton({ title, onPress }: Props) {
  return (
    <Container onPress={onPress}>
      <Row>
        <Icon glyph={personSecondaryIcon} size={21} />
        {!!title && <Text ml={5}>{title}</Text>}
      </Row>
      <ChevronIcon />
    </Container>
  )
}

SendCoinsScreenChooseContactButton.defaultProps = {
  title: undefined,
  onPress: undefined,
}

export default SendCoinsScreenChooseContactButton
