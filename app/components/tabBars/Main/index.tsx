import React, { useCallback } from 'react'
import { BottomTabBarProps } from '@react-navigation/bottom-tabs'
import { CommonActions } from '@react-navigation/native'

import map from 'lodash/map'

import { SafeAreaView } from 'services/safeArea'

import { Row } from 'components/ui'

import { Container } from './styles'
import TabItem from './TabItem'

// TODO: this doesn't work
type MainTabBarOptions = {
  tabBarIconGlyph: number
  tabBarIconProps: Record<string, any>
}
// --
type Props = BottomTabBarProps<MainTabBarOptions>

function MainTabBar({ state, descriptors, navigation }: Props) {
  const handleTabPress = useCallback(
    (route) => () => {
      const event = navigation.emit({
        type: 'tabPress',
        target: route.key,
        canPreventDefault: true,
      })

      if (!event.defaultPrevented) {
        navigation.dispatch({
          ...CommonActions.navigate(route.name),
          target: state.key,
        })
      }
    },
    [navigation, state],
  )

  const handleTabLongPress = useCallback(
    (route) => () => {
      navigation.emit({
        type: 'tabLongPress',
        target: route.key,
      })
    },
    [navigation],
  )

  const tabListEl = map(state.routes, (routeItem, index) => {
    const { options } = descriptors[routeItem.key]

    return (
      <TabItem
        focused={state.index === index}
        iconGlyph={(options as any).tabBarIconGlyph}
        iconProps={(options as any).tabBarIconProps}
        key={routeItem.key}
        label={options.tabBarLabel}
        mx={3}
        onLongPress={handleTabLongPress(routeItem)}
        onPress={handleTabPress(routeItem)}
      />
    )
  })

  return (
    <Container>
      <SafeAreaView bottom>
        <Row height={77}>{tabListEl}</Row>
      </SafeAreaView>
    </Container>
  )
}

export default MainTabBar
