import React from 'react'
import { pick } from '@styled-system/props'

import { Text } from 'components/ui'

import { AccessoryContainer, Container, ContainerProps, TextInput } from './styles'

type Props = ContainerProps & {
  placeholder?: string
  symbol?: string
  symbolColor?: string
}

function SendCoinsScreenAmountField({ placeholder, symbol, symbolColor, ...rest }: Props) {
  return (
    <Container {...pick(rest)} px={5}>
      <AccessoryContainer left={5}>
        {!!symbol && (
          <Text color={symbolColor} numberOfLines={1} semiBold>
            {symbol}
          </Text>
        )}
      </AccessoryContainer>
      <TextInput ml={37} placeholder={placeholder} />
    </Container>
  )
}

SendCoinsScreenAmountField.defaultProps = {
  placeholder: undefined,
  symbol: undefined,
  symbolColor: undefined,
}

export default SendCoinsScreenAmountField
