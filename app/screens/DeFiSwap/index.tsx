import React from 'react'
import { StackScreenProps } from '@react-navigation/stack'

import { swapDeFiImage } from 'assets/images'

import { SafeAreaView } from 'services/safeArea'

import { Button, Column, Image, StatusBar, Text } from 'components/ui'

import { Container } from './styles'

type Props = StackScreenProps<Record<string, any | undefined>, string>

function DeFiSwapScreen({ ...rest }: Props) {
  return (
    <SafeAreaView bottom top>
      <Container px={5}>
        <StatusBar barStyle="dark-content" />

        <Column fullHeight justifyBetween>
          <Column mt={90} mx={3} alignCenter>
            <Text fontSize={18} alignCenter bold>
              In order to stake on Binance Smart Chain (BSC) you need to have token in which you can
              swap for staking
            </Text>

            <Image mb={5} mt={9} size={240} source={swapDeFiImage} />

            <Text fontSize={16} alignCenter bold>
              First, you need to buy BNB.
            </Text>
          </Column>

          <Button title="+ BUY BNB" />
        </Column>
      </Container>
    </SafeAreaView>
  )
}

export default DeFiSwapScreen
