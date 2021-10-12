import React from 'react'
import { StackActions } from '@react-navigation/native'
import { StackHeaderProps } from '@react-navigation/stack'
import { useDebouncedCallback } from 'use-debounce/lib'

import { SafeAreaView } from 'services/safeArea'

import { Row, StatusBar, Text } from 'components/ui'

import { ActionButton, ChevronIcon, Container, Edge } from './styles'

type Props = StackHeaderProps

function DeFiStakeHeader({ scene, previous, navigation }: Props) {
  const debouncedGoBack = useDebouncedCallback(() => {
    if (navigation.isFocused() && navigation.canGoBack()) {
      navigation.dispatch({ ...StackActions.pop(), source: scene.route.key })
    }
  }, 50)

  return (
    <Container pb={5} pt={4}>
      <StatusBar barStyle="light-content" />
      <SafeAreaView top>
        <Row mx={5} alignCenter justifyBetween>
          {!!previous && (
            <Edge>
              <ActionButton onPress={debouncedGoBack.callback}>
                <ChevronIcon />
              </ActionButton>
            </Edge>
          )}
          <Text color="textContrast" fontSize={2} alignCenter semiBold>
            Stake Cake
          </Text>
          {/* TODO: temp */}
          <Row />
          {/* -- */}
        </Row>
      </SafeAreaView>
    </Container>
  )
}

export default DeFiStakeHeader
