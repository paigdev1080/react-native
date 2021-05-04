import React, { useCallback } from 'react'
import { pick } from '@styled-system/props'

import replace from 'lodash/replace'

import { Text } from 'components/ui'

import { AccessoryContainer, Container, ContainerProps, TextInput } from './styles'

type Props = ContainerProps & {
  disabled?: boolean
  placeholder?: string
  symbol?: string
  symbolColor?: string
  value?: string
  onChange?: (string) => void
}

function TransactionSetupScreenAmountField({
  disabled,
  placeholder,
  symbol,
  symbolColor,
  value,
  onChange,
  ...rest
}: Props) {
  const handleChangeText = useCallback(
    (text) => {
      onChange?.(replace(text, ',', '.'))
    },
    [onChange],
  )

  return (
    <Container {...pick(rest)} px={5}>
      <AccessoryContainer left={5}>
        {!!symbol && (
          <Text color={symbolColor} numberOfLines={1} semiBold>
            {symbol}
          </Text>
        )}
      </AccessoryContainer>
      <TextInput
        editable={!disabled}
        keyboardType="decimal-pad"
        ml={37}
        placeholder={placeholder}
        value={value}
        onChangeText={handleChangeText}
      />
    </Container>
  )
}

TransactionSetupScreenAmountField.defaultProps = {
  disabled: false,
  placeholder: undefined,
  symbol: undefined,
  symbolColor: undefined,
  value: undefined,
  onChange: undefined,
}

export default TransactionSetupScreenAmountField
