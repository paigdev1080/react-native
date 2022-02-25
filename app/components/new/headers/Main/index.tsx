import React from 'react'
import { StackActions } from '@react-navigation/native'
import { StackHeaderProps } from '@react-navigation/stack'
import { themeGet } from '@styled-system/theme-get'
import { useTheme } from 'styled-components'
import { useDebouncedCallback } from 'use-debounce'

import BackArrowIcon from 'assets/images/icons/backArrow.svg'

import { SafeAreaView } from 'services/safeArea'

import { StatusBar } from 'components/new/ui'
import { Column, Row, Text } from 'components/ui'

import { BackIconContainer, Button, BUTTON_WIDTH } from './styles'

type Props = StackHeaderProps & {
  scene: {
    descriptor: {
      options: {
        title?: string
        renderAccessory?: (data: { tintColor: string; activeTintColor: string }) => Element
      }
    }
  }
}

// TODO: add support for back button hiding
function MainHeader({ scene, navigation }: Props) {
  const theme = useTheme()
  const { options } = scene.descriptor

  const debouncedGoBack = useDebouncedCallback(() => {
    if (navigation.isFocused() && navigation.canGoBack()) {
      navigation.dispatch({ ...StackActions.pop(), source: scene.route.key })
    }
  }, 50)

  return (
    <Column bg="primary">
      <StatusBar />
      <SafeAreaView top />

      <Row height="56px" alignCenter>
        <Button onPress={debouncedGoBack}>
          <BackIconContainer>
            <BackArrowIcon fill="text" />
          </BackIconContainer>
        </Button>
        <Text fontSize={2} numberOfLines={1} alignCenter semiBold stretch>
          {options.title}
        </Text>

        <Column width={`${BUTTON_WIDTH}px`}>
          {options.renderAccessory?.({
            tintColor: themeGet('colors.text')({ theme }),
            activeTintColor: themeGet('colors.accent')({ theme }),
          })}
        </Column>
      </Row>
    </Column>
  )
}

export default MainHeader
