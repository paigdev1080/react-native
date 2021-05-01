import React from 'react'
import { StackActions } from '@react-navigation/native'
import { StackHeaderProps } from '@react-navigation/stack'
import { useTheme } from 'styled-components'
import { useDebouncedCallback } from 'use-debounce/lib'

import { useApp } from 'services/app'
import { SafeAreaView } from 'services/safeArea'
import { getColor } from 'services/theme'

import { Column, Row, StatusBar } from 'components/ui'

import { ActionButton, ChevronIcon, Container, Text } from './styles'

type Props = StackHeaderProps & {
  scene: {
    descriptor: {
      options: {
        title?: string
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
}

function TitledHeader({ scene, previous, navigation }: Props) {
  const { darkMode } = useApp()
  const theme = useTheme()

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
    const title = scene?.descriptor?.options?.title || null

    if (title) {
      return (
        <Column alignStart stretch>
          {title && (
            <Text fontSize={6} numberOfLines={1} semiBold>
              {title}
            </Text>
          )}
        </Column>
      )
    }

    return null
  }

  const renderAccessory = () =>
    scene?.descriptor?.options?.renderAccessory?.({
      tintColor: getColor('titledHeader.accessoryIcon.tintColor')({ theme }),
      activeTintColor: getColor('titledHeader.accessoryIcon.active.tintColor')({ theme }),
    })

  return (
    <Container>
      <StatusBar barStyle={darkMode ? 'light-content' : 'dark-content'} />

      <SafeAreaView top>
        <Row height="56px" px={6} alignCenter>
          {renderBackButton()}
          {renderContent()}
          {renderAccessory()}
        </Row>
      </SafeAreaView>
    </Container>
  )
}

export default TitledHeader
