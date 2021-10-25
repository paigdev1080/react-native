import React from 'react'
import { StackActions } from '@react-navigation/native'
import { StackHeaderProps } from '@react-navigation/stack'
import { useDebouncedCallback } from 'use-debounce/lib'

import { Coin } from 'constants/enums'

import { SafeAreaView } from 'services/safeArea'

import { CurrencyIcon, Row, StatusBar, Text } from 'components/ui'

import { ActionButton, ChevronIcon, Container, Edge } from './styles'

type Props = StackHeaderProps

function DeFiDetailHeader({ scene, previous, navigation }: Props) {
  const debouncedGoBack = useDebouncedCallback(() => {
    if (navigation.isFocused() && navigation.canGoBack()) {
      navigation.dispatch({ ...StackActions.pop(), source: scene.route.key })
    }
  }, 50)

  return (
    <Container pb={3} pt={3}>
      <StatusBar barStyle="light-content" />
      <SafeAreaView top>
        <Row mx={5} alignCenter>
          {!!previous && (
            <Edge>
              <ActionButton mr={6} onPress={debouncedGoBack.callback}>
                <ChevronIcon />
              </ActionButton>
            </Edge>
          )}
          <CurrencyIcon coin={Coin.CAKE} mr={4} size={36} />
          <Text color="textContrast" fontSize={2} semiBold>
            Auto CAKE
          </Text>
        </Row>
      </SafeAreaView>
    </Container>
  )
}

export default DeFiDetailHeader
