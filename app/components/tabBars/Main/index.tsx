import {
  BottomTabDescriptorMap,
  BottomTabNavigationEventMap,
} from '@react-navigation/bottom-tabs/lib/typescript/src/types'
import {
  CommonActions,
  NavigationHelpers,
  ParamListBase,
  TabNavigationState,
} from '@react-navigation/native'
import React from 'react'

import map from 'lodash/map'

import { SafeAreaView } from 'services/safeArea'

import { Column, Row } from 'components/ui'

import TabItem from './TabItem'

type Props = {
  state: TabNavigationState<ParamListBase>
  descriptors: BottomTabDescriptorMap
  navigation: NavigationHelpers<ParamListBase, BottomTabNavigationEventMap>
}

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
    navigation.emit({
      type: 'tabLongPress',
      target: route.key,
    })
  }

  const tabListEl = map(state.routes, (routeItem, index) => {
    const { options } = descriptors[routeItem.key]

    return (
      <TabItem
        focused={state.index === index}
        iconGlyph={options.tabBarIconGlyph}
        iconProps={options.tabBarIconProps}
        key={routeItem.key}
        label={options.tabBarLabel}
        route={routeItem}
        onLongPress={handleTabLongPress}
        onPress={handleTabPress}
      />
    )
  })

  return (
    <Column backgroundColor="background">
      <SafeAreaView bottom>
        <Row height="66px" borderTop>
          {tabListEl}
        </Row>
      </SafeAreaView>
    </Column>
  )
}

export default MainTabBar
