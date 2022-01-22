import React from 'react'
import { View } from 'react-native'
import { BottomTabNavigationEventMap } from '@react-navigation/bottom-tabs/lib/typescript/src/types'
import { NavigationHelpers, ParamListBase, StackActions } from '@react-navigation/native'
import { useDebouncedCallback } from 'use-debounce/lib'

import { SafeAreaView } from 'services/safeArea'

import { Row, StatusBar, Text } from 'components/ui'

import { ActionButton, ChevronIcon, Container } from './styles'

type Props = {
  scene: any
  previous: any
  navigation?: NavigationHelpers<ParamListBase, BottomTabNavigationEventMap>
  onCancelStake?: () => void
}

function DeFiStakeHeader({ scene, previous, navigation, onCancelStake }: Props) {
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
            <View left={16} position="absolute" top={7}>
              <ActionButton onPress={debouncedGoBack.callback}>
                <ChevronIcon />
              </ActionButton>
            </View>
          )}
          <Text color="textContrast" fontSize={2} numberOfLines={1} semiBold>
            Stake Cake
          </Text>
          <View position="absolute" right={16}>
            <ActionButton onPress={onCancelStake}>
              <Text color="textContrast">Cancel</Text>
            </ActionButton>
          </View>
        </Row>
      </SafeAreaView>
    </Container>
  )
}

export default DeFiStakeHeader
