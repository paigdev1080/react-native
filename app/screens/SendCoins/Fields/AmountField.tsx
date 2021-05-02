import React from 'react'
import { pick } from '@styled-system/props'

import { Text } from 'components/ui'

import { AccessoryContainer, Container, ContainerProps, TextInput } from './styles'

type Props = ContainerProps & {
  placeholder?: string
  symbol?: string
  symbolColor?: string
  value?: string
  onChange?: (string) => void
}

function SendCoinsScreenAmountField({
  placeholder,
  symbol,
  symbolColor,
  value,
  onChange,
  ...rest
}: Props) {
  return (
    <Container {...pick(rest)} px={5}>
      <AccessoryContainer left={5}>
        {!!symbol && (
          <Text color={symbolColor} numberOfLines={1} semiBold>
            {symbol}
          </Text>
        )}
      </AccessoryContainer>
      <TextInput ml={37} placeholder={placeholder} value={value} onChangeText={onChange} />
    </Container>
  )
}

SendCoinsScreenAmountField.defaultProps = {
  placeholder: undefined,
  symbol: undefined,
  symbolColor: undefined,
  value: undefined,
  onChange: undefined,
}

export default SendCoinsScreenAmountField
