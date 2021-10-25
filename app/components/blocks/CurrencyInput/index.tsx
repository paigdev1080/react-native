import React, { useCallback } from 'react'
import { pick } from '@styled-system/props'
import numeral from 'numeral'

import { Text } from 'components/ui'

import { Container, ContainerProps, Content, LabelContainer, TextInput } from './styles'

type Props = ContainerProps & {
  disabled?: boolean
  exchangeRate?: number // TODO: add currency param instead
  title?: string
  value?: string
  onChange?: (value: string) => void
}

function CurrencyInput({ disabled, exchangeRate, title, value, onChange, ...rest }: Props) {
  const handleChangeText = useCallback(
    (text) => {
      // NOTE: temp workaround for iOS
      onChange?.(text?.replace(',', '.'))
      // --
    },
    [onChange],
  )

  return (
    <Container {...pick(rest)}>
      <Content>
        <Text color="textSuccess" semiBold>
          {title}
        </Text>
        <TextInput
          editable={!disabled}
          keyboardType="decimal-pad"
          value={value}
          onChangeText={handleChangeText}
        />
        {/* NOTE: for demo purposes */}
        {!!value && (
          <Text color="textDustyGrey">
            = {numeral(Number(value) * (exchangeRate ?? 1)).format('0.00')} USD
          </Text>
        )}
        {/* -- */}
      </Content>

      <LabelContainer>
        <Text color="textPlaceholder" fontSize={0}>
          Amount
        </Text>
      </LabelContainer>
    </Container>
  )
}

export default CurrencyInput
