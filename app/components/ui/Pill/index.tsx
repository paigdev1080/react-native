import React from 'react'
import { pick } from '@styled-system/props'

import { Row, Text } from 'components/ui'

import { Container, ContainerProps } from './styles'

type Props = ContainerProps & {
  title?: string
  onPress?: () => void
}

function Pill({ title, onPress, ...rest }: Props) {
  return (
    <Container {...pick(rest)} secondary onPress={onPress}>
      <Row alignCenter>
        <Text color="textSuccess" fontSize={0} numberOfLines={1}>
          {title}
        </Text>
      </Row>
    </Container>
  )
}

Pill.defaultProps = {
  title: undefined,
  onPress: undefined,
}

export default Pill
