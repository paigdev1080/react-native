import React, { useCallback } from 'react'
import { pick } from '@styled-system/props'

import { Row, Text } from 'components/ui'

import { Container, ContainerProps, LabelContainer, TextInput } from './styles'

type Props = ContainerProps & {
  disabled?: boolean
  title?: string
  value?: string
  onChange?: (value: string) => void
}

function CurrencyInput({ disabled, title, value, onChange, ...rest }: Props) {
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
      <Row alignCenter justifyBetween>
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
        {!!value && <Text color="textDustyGrey">= {value} USD</Text>}
        {/* -- */}
      </Row>

      <LabelContainer>
        <Text color="textPlaceholder" fontSize={0}>
          Amount
        </Text>
      </LabelContainer>
    </Container>
  )
}

export default CurrencyInput
