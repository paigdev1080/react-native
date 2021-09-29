import React from 'react'
import { StackActions } from '@react-navigation/native'
import { StackHeaderProps } from '@react-navigation/stack'
import { useDebouncedCallback } from 'use-debounce/lib'

import { SafeAreaView } from 'services/safeArea'

import { Row, StatusBar, Text } from 'components/ui'

import { ActionButton, ChevronIcon, CloseIcon, Container, Edge } from './styles'

type Props = StackHeaderProps & {
  scene: {
    route?: {
      params?: {
        channelId?: string
      }
    }
  }
}

function DeFiStakeHeader({ scene, previous, navigation }: Props) {
  const debouncedGoBack = useDebouncedCallback(() => {
    if (navigation.isFocused() && navigation.canGoBack()) {
      navigation.dispatch({ ...StackActions.pop(), source: scene.route.key })
    }
  }, 50)

  const renderBackButton = () => {
    if (previous) {
      return (
        <Edge>
          <ActionButton onPress={debouncedGoBack.callback}>
            <ChevronIcon />
          </ActionButton>
        </Edge>
      )
    }

    return null
  }

  const renderCrossButton = () => (
    <Edge>
      <CloseIcon />
    </Edge>
  )

  return (
    <Container pb={5} pt={4}>
      <StatusBar barStyle="light-content" />

      <SafeAreaView top>
        <Row mx={5} alignCenter justifyBetween>
          {renderBackButton()}
          <Text color="textContrast" fontSize={2} alignCenter semiBold>
            Stake Cake
          </Text>
          {renderCrossButton()}
        </Row>
      </SafeAreaView>
    </Container>
  )
}

export default DeFiStakeHeader
