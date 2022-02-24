import React from 'react'
import { BottomTabBarProps } from '@react-navigation/bottom-tabs'
import { CommonActions } from '@react-navigation/native'

import map from 'lodash/map'

import { SafeAreaView } from 'services/safeArea'

import { Column, Row } from 'components/ui'

import TabItem from './TabItem'

type Props = BottomTabBarProps

function MainTabBar({ state, descriptors, navigation }: Props) {
  const handleTabPress = (route) => {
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
  }

  const handleTabLongPress = (route) => {
    navigation.emit({ type: 'tabLongPress', target: route.key })
  }

  const tabsEl = map(state.routes, (route, index) => {
    const { options } = descriptors[route.key]

    const label =
      // eslint-disable-next-line no-nested-ternary
      options.tabBarLabel !== undefined
        ? options.tabBarLabel
        : options.title !== undefined
        ? options.title
        : route.name

    return (
      <TabItem
        focused={state.index === index}
        icon={options.tabBarIcon}
        key={route.key}
        label={label}
        onLongPress={() => handleTabLongPress(route)}
        onPress={() => handleTabPress(route)}
      />
    )
  })

  return (
    <Column backgroundColor="primary">
      <Row height="79px">{tabsEl}</Row>
      <SafeAreaView bottom />
    </Column>
  )
}

export default MainTabBar
