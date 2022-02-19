import React from 'react'

import { foreignLinkIcon } from 'assets/images'

import { Image, Row, Text } from 'components/ui'

import { Container } from './styles'

type Props = {
  title?: string
  onPress?: () => void
}

function DeFiDetailButton({ title, onPress }: Props) {
  return (
    <Container px={4} py={3} secondary onPress={onPress}>
      <Row alignCenter>
        <Text color="textSuccess" fontSize={12} numberOfLines={1}>
          {title}
        </Text>
        <Image height={10} ml={2} source={foreignLinkIcon} width={10} />
      </Row>
    </Container>
  )
}

DeFiDetailButton.defaultProps = {
  title: undefined,
  onPress: undefined,
}

export default DeFiDetailButton
