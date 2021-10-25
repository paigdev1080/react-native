import React from 'react'

import { SafeAreaView } from 'services/safeArea'

import { Row, StatusBar } from 'components/ui'

import Button from './Button'
import { Container } from './styles'

type Props = {
  onPress?: () => void
}

// TODO: extract to headers folder
function DeFiScreenHeader({ onPress }: Props) {
  return (
    <Container pb={5} pt={4}>
      <StatusBar barStyle="light-content" />
      <SafeAreaView top>
        <Row px={5} alignCenter justifyEnd>
          <Button title="+ Stake Coin" onPress={onPress} />
        </Row>
      </SafeAreaView>
    </Container>
  )
}

export default DeFiScreenHeader
