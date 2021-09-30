import React from 'react'

import { Row, Text } from 'components/ui'

import { Container, LabelContainer, TextInput } from './styles'

function Input() {
  return (
    <Container mb={5} mt={6} px={5} py={5}>
      <Row justifyBetween>
        <Text color="textSuccess" semiBold>
          CAKE
        </Text>
        <TextInput />
        <Text color="textDustyGrey">= 121.63 USD</Text>
      </Row>

      <LabelContainer>
        <Text color="textPlaceholder" fontSize={0}>
          Amount
        </Text>
      </LabelContainer>
    </Container>
  )
}

export default Input
