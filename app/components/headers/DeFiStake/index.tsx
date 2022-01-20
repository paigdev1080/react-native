import React from 'react'
import {NavigationHelpers, ParamListBase, StackActions} from '@react-navigation/native'
import { StackHeaderProps } from '@react-navigation/stack'
import { useDebouncedCallback } from 'use-debounce/lib'

import { SafeAreaView } from 'services/safeArea'

import { Row, StatusBar, Text } from 'components/ui'

import {
  ActionButton,
  ActionButtonAtMiddle,
  CancelText,
  ChevronIcon,
  Container,
  Edge,
  EndingEdge,
  StartingEdge
} from './styles'
import {BottomTabNavigationEventMap} from "@react-navigation/bottom-tabs/lib/typescript/src/types";


type Props = {
  scene: any,
  previous: any,
  navigation?: NavigationHelpers<ParamListBase, BottomTabNavigationEventMap>,
  onPressCancelStake?: () => void
}


function DeFiStakeHeader({ scene, previous, navigation, onPressCancelStake }: Props) {
  const debouncedGoBack = useDebouncedCallback(() => {
    if (navigation?.isFocused() && navigation?.canGoBack()) {
      navigation?.dispatch({ ...StackActions.pop(), source: scene.route.key })
    }
  }, 50)

  return (
    <Container pb={5} pt={4}>
      <StatusBar barStyle="light-content" />
      <SafeAreaView top>
            <Row fullWidth justifyCenter>
              {!!previous && (
                <StartingEdge>
                  <ActionButtonAtMiddle onPress={debouncedGoBack.callback}>
                    <ChevronIcon />
                  </ActionButtonAtMiddle>
                </StartingEdge>
              )}
              <Text color="textContrast" fontSize={16} numberOfLines={1} semiBold>
                Stake Cake
              </Text>
              <EndingEdge>
                <ActionButton mr={4} onPress={onPressCancelStake}>
                  <Text color="textContrast">Cancel</Text>
                </ActionButton>
              </EndingEdge>
            </Row>

      </SafeAreaView>
    </Container>
  )
}

export default DeFiStakeHeader
