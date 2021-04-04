import React, { useCallback, useMemo } from 'react'
import { DrawerActions, StackActions } from '@react-navigation/native'
import { StackHeaderProps } from '@react-navigation/stack'
import { useDebouncedCallback } from 'use-debounce'

import { useApp } from 'services/app'
import { useScopedI18n } from 'services/i18n'
import { SafeAreaView } from 'services/safeArea'

import { Column, Row, StatusBar, Text } from 'components/ui'

import { ActionButton, ChevronIcon, Edge, Title } from './styles'

type Props = StackHeaderProps & {
  height?: number
}

function MainHeader({ height, navigation, scene, previous }: Props) {
  const { darkMode } = useApp()
  const s = useScopedI18n('header.main')
  const { options } = scene.descriptor

  const debouncedGoBack = useDebouncedCallback(() => {
    if (navigation.isFocused() && navigation.canGoBack()) {
      navigation.dispatch({
        ...StackActions.pop(),
        source: scene.route.key,
      })
    }
  }, 50)

  const openMenu = useCallback(() => {
    navigation.dispatch(DrawerActions.openDrawer())
  }, [navigation])

  const leftEdgeEl = useMemo(() => {
    if (options.headerLeft) {
      return <Edge left>{options.headerLeft({ openMenu })}</Edge>
    }

    if (previous) {
      return (
        <Edge left>
          <ActionButton onPress={debouncedGoBack.callback}>
            <ChevronIcon />

            <Text color="genericPrimaryActive" ml={3} numberOfLines={1}>
              {s('button.back')}
            </Text>
          </ActionButton>
        </Edge>
      )
    }

    return null
  }, [options, previous, s, openMenu, debouncedGoBack])

  const rightEdgeEl = useMemo(() => {
    if (options.headerRight) {
      return <Edge right>{options.headerRight({ openMenu })}</Edge>
    }

    return null
  }, [options, openMenu])

  const titleEl = useMemo(() => <Title hasEdge={!!leftEdgeEl}>{options.title}</Title>, [
    options.title,
    leftEdgeEl,
  ])

  return (
    <Column backgroundColor="background">
      <StatusBar barStyle={darkMode ? 'light-content' : 'dark-content'} />

      <SafeAreaView top>
        <Row height={height} px={5} alignCenter>
          {leftEdgeEl}
          {titleEl}
          {rightEdgeEl}
        </Row>
      </SafeAreaView>
    </Column>
  )
}

MainHeader.defaultProps = {
  height: 50,
}

export default MainHeader
