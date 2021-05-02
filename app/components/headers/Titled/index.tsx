import React from 'react'
import { StackActions } from '@react-navigation/native'
import { StackHeaderProps } from '@react-navigation/stack'
import { useTheme } from 'styled-components'
import { useDebouncedCallback } from 'use-debounce/lib'

import { SafeAreaView } from 'services/safeArea'
import { getColor } from 'services/theme'

import { Column, Row } from 'components/ui'

import { ActionButton, ChevronIcon, Container, StatusBar, Text } from './styles'

type Props = StackHeaderProps & {
  colorless?: boolean
  extraHeight?: number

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
        }) => Element
        renderBottomContent?: () => Element
      }
    }
  }
}

function TitledHeader({ scene, previous, navigation, colorless = false, extraHeight = 0 }: Props) {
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
          <ChevronIcon colorless={colorless} />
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
            <Text colorless={colorless} fontSize={6} numberOfLines={1} semiBold>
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

  const renderBottomContent = () => scene?.descriptor?.options?.renderBottomContent?.()

  const renderExtraHeight = () => {
    if (extraHeight) {
      return <Row height={extraHeight}>{renderBottomContent()}</Row>
    }

    return null
  }

  return (
    <Container colorless={colorless}>
      <StatusBar colorless={colorless} />

      <SafeAreaView top>
        <Row height="56px" px={6} alignCenter>
          {renderBackButton()}
          {renderContent()}
          {renderAccessory()}
        </Row>

        {renderExtraHeight()}
      </SafeAreaView>
    </Container>
  )
}

export default TitledHeader
