import React from 'react'

import { foreignLinkIcon } from 'assets/images'

import { Image, Row, Text } from 'components/ui'

import { Container } from './styles'

type Props = {
  title?: string
  onPress?: () => void
}

const DeFiStakeTag = ({ title, onPress }: Props) => (
  <Container px={4} py={3} secondary onPress={onPress}>
    <Row alignCenter>
      <Text color="textSuccess" fontSize={0} numberOfLines={1}>
        {title}
      </Text>
    </Row>
  </Container>
)

DeFiStakeTag.defaultProps = {
  title: undefined,
  onPress: undefined,
}

export default DeFiStakeTag
