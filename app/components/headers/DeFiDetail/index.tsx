import React from 'react'
import { StackActions } from '@react-navigation/native'
import { StackHeaderProps } from '@react-navigation/stack'
import { useDebouncedCallback } from 'use-debounce'

import BackArrowIcon from 'assets/images/icons/backArrow.svg'

import { Coin } from 'constants/enums'

import { SafeAreaView } from 'services/safeArea'

import { Column, CurrencyIcon, Row, StatusBar, Text } from 'components/ui'

import { ActionButton } from './styles'

type Props = StackHeaderProps

function DeFiDetailHeader({ scene, navigation }: Props) {
  const debouncedGoBack = useDebouncedCallback(() => {
    if (navigation.isFocused() && navigation.canGoBack()) {
      navigation.dispatch({ ...StackActions.pop(), source: scene.route.key })
    }
  }, 50)

  return (
    <Column backgroundColor="primary">
      <StatusBar />
      <SafeAreaView top />

      <Row height="56px" alignCenter>
        <ActionButton pr={2} onPress={debouncedGoBack}>
          <BackArrowIcon fill="text" />
        </ActionButton>
        <CurrencyIcon coin={Coin.CAKE} ml={4} size={36} />
        <Text fontSize={2} ml={3} semiBold>
          Auto CAKE
        </Text>
      </Row>
    </Column>
  )
}

export default DeFiDetailHeader
