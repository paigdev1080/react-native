import React from 'react'
import { StackActions } from '@react-navigation/native'
import { StackHeaderProps } from '@react-navigation/stack'
import { useDebouncedCallback } from 'use-debounce/lib'

import { SafeAreaView } from 'services/safeArea'

import { Row, StatusBar } from 'components/ui'

import { ActionButton, ChevronIcon, Container } from './styles'

type Props = StackHeaderProps & {
  scene: {
    descriptor: {
      options: {
        renderContent?: () => Element
      }
    }
  }
}

function UtilityHeader({ scene, previous, navigation }: Props) {
  const debouncedGoBack = useDebouncedCallback(() => {
    if (navigation.isFocused() && navigation.canGoBack()) {
      navigation.dispatch({ ...StackActions.pop(), source: scene.route.key })
    }
  }, 50)

  const renderBackButton = () => {
    if (previous) {
      return (
        <ActionButton mr={4} onPress={debouncedGoBack.callback}>
          <ChevronIcon />
        </ActionButton>
      )
    }

    return null
  }

  const renderContent = () => {
    const content = scene?.descriptor?.options?.renderContent?.()

    if (content) {
      return <Row stretch>{content}</Row>
    }

    return null
  }

  return (
    <Container>
      <StatusBar barStyle="light-content" />

      <SafeAreaView top>
        <Row height="42px" pt={2} px={5} alignCenter>
          {renderBackButton()}
          {renderContent()}
        </Row>
      </SafeAreaView>
    </Container>
  )
}

export default UtilityHeader
