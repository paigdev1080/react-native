import React from 'react'

import { SafeAreaView } from 'services/safeArea'

import { Column, Row, StatusBar, Text } from 'components/ui'

import Button from './Button'
import { Container } from './styles'

type Props = {
  onPress?: () => void
}

function DeFiScreenHeader({ onPress }: Props) {
  return (
    <Container pb={5} pt={4}>
      <StatusBar barStyle="light-content" />

      <SafeAreaView top>
        <Row px={5} alignCenter justifyBetween>
          <Column>
            <Text color="textContrast" fontSize={2}>
              Last 7d Profit:
            </Text>
            <Text color="textContrast" fontSize={6} mt={2} bold>
              $650
            </Text>
          </Column>

          <Button title="+ Stake Coin" onPress={onPress} />
        </Row>
      </SafeAreaView>
    </Container>
  )
}

export default DeFiScreenHeader
