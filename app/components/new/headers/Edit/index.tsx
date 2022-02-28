import React from 'react'
import { StackActions } from '@react-navigation/native'
import { StackHeaderProps } from '@react-navigation/stack'
import { themeGet } from '@styled-system/theme-get'
import { useTheme } from 'styled-components'
import { useDebouncedCallback } from 'use-debounce'

import CrossIcon from 'assets/images/icons/cross.svg'

import { SafeAreaView } from 'services/safeArea'

import { Column, Row, StatusBar } from 'components/new/ui'
import { Text } from 'components/ui'

import { ActionButton } from './styles'

type Props = StackHeaderProps & {
  scene: {
    descriptor: {
      options: {
        renderAccessory?: (data: { tintColor: string; activeTintColor: string }) => Element
      }
    }
  }
}

function EditHeader({ scene, navigation }: Props) {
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

      <Row height="56px" fullWidth justifyBetween>
        <ActionButton ml={5} onPress={debouncedGoBack}>
          <CrossIcon fill="text" height={16} width={16} />
        </ActionButton>
        <Column justifyCenter>
          <Text fontSize={2} numberOfLines={1} semiBold>
            Edit
          </Text>
        </Column>
        <Row>
          {options.renderAccessory?.({
            tintColor: themeGet('colors.text')({ theme }),
            activeTintColor: themeGet('colors.accent')({ theme }),
          })}
        </Row>
      </Row>
    </Column>
  )
}

export default EditHeader
