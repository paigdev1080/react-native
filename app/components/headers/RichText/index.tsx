import React from 'react'
import { StackActions } from '@react-navigation/native'
import { StackHeaderProps } from '@react-navigation/stack'
import { useTheme } from 'styled-components'
import { useDebouncedCallback } from 'use-debounce/lib'

import { SafeAreaView } from 'services/safeArea'
import { getColor } from 'services/theme'

import { Column, Row, StatusBar } from 'components/ui'

import { ActionButton, ChevronIcon, Container, Edge, Text } from './styles'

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
}

// TODO: rewrite this !!!!!!!!!!!!!
function RichTextHeader({ scene, previous, navigation }: Props) {
  const theme = useTheme()

  const debouncedGoBack = useDebouncedCallback(() => {
    if (navigation.isFocused() && navigation.canGoBack()) {
      navigation.dispatch({ ...StackActions.pop(), source: scene.route.key })
    }
  }, 50)

  const renderBackButton = () => {
    if (previous) {
      return (
        <Edge>
          <ActionButton mr={4} onPress={debouncedGoBack.callback}>
            <ChevronIcon />
          </ActionButton>
        </Edge>
      )
    }

    return null
  }

  const renderContent = () => {
    const title = scene?.descriptor?.options?.title || null
    const description = scene?.descriptor?.options?.description || null

    if (title || description) {
      return (
        <Column alignCenter stretch>
          {title && (
            <Text fontSize={2} numberOfLines={1} semiBold>
              {title}
            </Text>
          )}

          {description && (
            <Text fontSize={0} mt={1} numberOfLines={1} medium>
              {description}
            </Text>
          )}
        </Column>
      )
    }

    return null
  }

  const renderAccessory = () => {
    const accEl =
      scene?.descriptor?.options?.renderAccessory?.({
        tintColor: getColor('header.accessoryIcon.tintColor')({ theme }),
        activeTintColor: getColor('header.accessoryIcon.active.tintColor')({ theme }),
      }) || null

    return <Edge isRight>{accEl}</Edge>
  }

  return (
    <Container>
      <StatusBar barStyle="light-content" />

      <SafeAreaView top>
        <Row height={56} px={5} alignCenter>
          {renderBackButton()}
          {renderContent()}
          {renderAccessory()}
        </Row>
      </SafeAreaView>
    </Container>
  )
}

export default RichTextHeader
