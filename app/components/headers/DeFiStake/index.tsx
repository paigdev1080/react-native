import React from 'react'
import { StackActions } from '@react-navigation/native'
import { StackHeaderProps } from '@react-navigation/stack'
import { useDebouncedCallback } from 'use-debounce/lib'

import { SafeAreaView } from 'services/safeArea'

import { Row, StatusBar, Text } from 'components/ui'

import { ActionButton, ChevronIcon, Container } from './styles'

type Props = StackHeaderProps & {
  scene: {
    descriptor: {
      options: {
        title?: string
        description?: string
        renderAccessory?: ({
          tintColor,
          activeTintColor,
        }: {
          tintColor: string
          activeTintColor: string
        }) => void
      }
    }
  }
  onCancelStake?: () => void
}

function DeFiStakeHeader({ scene, previous, navigation, onCancelStake }: Props) {
  const debouncedGoBack = useDebouncedCallback(() => {
    if (navigation?.isFocused() && navigation?.canGoBack()) {
      navigation?.dispatch({ ...StackActions.pop(), source: scene.route.key })
    }
  }, 50)

  return (
    <Container pb={5} pt={4}>
      <StatusBar barStyle="light-content" />
      <SafeAreaView top>
        <Row justifyCenter>
          {!!previous && (
            <ActionButton left onPress={debouncedGoBack.callback}>
              <ChevronIcon />
            </ActionButton>
          )}
          <Text color="textContrast" fontSize={2} numberOfLines={1} semiBold>
            Stake Cake
          </Text>
          <ActionButton right onPress={onCancelStake}>
            <Text color="textContrast">Cancel</Text>
          </ActionButton>
        </Row>
      </SafeAreaView>
    </Container>
  )
}

export default DeFiStakeHeader
