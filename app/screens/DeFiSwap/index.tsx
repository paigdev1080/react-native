import React, {useEffect, useState} from 'react'
import { Dimensions } from 'react-native'
import { StackScreenProps } from '@react-navigation/stack'
import Carousel from 'react-native-snap-carousel'

import { swapDeFiImage } from 'assets/images'

import { SafeAreaView } from 'services/safeArea'

import { Button, Column, Image, StatusBar, Text } from 'components/ui'

import DeFiSwapPagination from './Pagination'
import { Container } from './styles'
import CancelStakeModal from "../DeFiStake/Modals/CancelStakeModal";
import {StackActions} from "@react-navigation/native";

type Props = StackScreenProps<Record<string, any | undefined>, string> & {
  onBuyCoin?: () => void
}

const entries = ['', '', '', '']
const windowWidth = Dimensions.get('window').width

function DeFiSwapScreen({ onBuyCoin }: Props) {
  const [activeSlideIndex, setActiveSlideIndex] = React.useState(0)

  const renderItem = () => (
    <Column pt={110} px={6} alignCenter>
      <Text fontSize={18} alignCenter bold>
        In order to stake on Binance Smart Chain (BSC) you need to have token in which you can swap
        for staking
      </Text>

      <Image mb={5} mt={9} size={240} source={swapDeFiImage} />

      <Text fontSize={16} mb={60} alignCenter bold>
        First, you need to buy BNB.
      </Text>
    </Column>
  )

  return (
    <SafeAreaView bottom top>
      <Container px={5}>
        <StatusBar barStyle="dark-content" />

        <Column fullHeight justifyBetween>
          <Column>
            <Carousel
              containerCustomStyle={{
                flexGrow: 0,
              }}
              data={entries}
              inactiveSlideOpacity={1}
              inactiveSlideScale={1}
              itemWidth={windowWidth}
              renderItem={renderItem}
              sliderWidth={windowWidth}
              enableMomentum
              enableSnap
              onSnapToItem={(index) => {
                setActiveSlideIndex(index)
              }}
            />
            <DeFiSwapPagination activeSlideIndex={activeSlideIndex} length={entries.length} />
          </Column>

          <Column px={5}>
            <Button title="+ BUY BNB" onPress={onBuyCoin} />
          </Column>
        </Column>
      </Container>
    </SafeAreaView>
  )
}

export default DeFiSwapScreen
