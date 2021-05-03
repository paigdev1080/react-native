import React from 'react'
import { WidthProps } from 'styled-system'

import { Text } from 'components/ui'

import { Container } from './styles'

type Props = WidthProps & {
  request: Api.Request
  onPress?: (request: Api.Request) => void
}

function RequestListItem({ request, onPress }: Props) {
  return (
    <Container onPress={() => onPress?.(request)}>
      <Text color="textContrast" numberOfLines={4} medium>
        State: {request.state}
        {'\n'}Amount: {request.amount}
        {'\n'}Coin: {request.coin}
      </Text>
    </Container>
  )
}

RequestListItem.defaultProps = {
  onPress: undefined,
}

export default RequestListItem
