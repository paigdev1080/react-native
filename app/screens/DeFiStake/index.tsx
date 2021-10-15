import React, { useCallback, useEffect, useRef, useState } from 'react'
import { Dimensions } from 'react-native'
import { useQuery } from '@apollo/client'
import { StackScreenProps } from '@react-navigation/stack'
import Carousel from 'react-native-snap-carousel'

import stakeByPoolAndWalletQuery from 'graphql/queries/stakeByPoolAndWallet.graphql'

import { Coin, StakingPool } from 'constants/enums'

import { useApp } from 'services/app'

import Utils from 'utils'

import { Column } from 'components/ui'

import StakeTab from './Tabs/Stake'
import SwapTab from './Tabs/Swap'
import UnlockStakingTab from './Tabs/UnlockStaking'
import DeFiStakePagination from './Pagination'

type Props = StackScreenProps<Record<string, any | undefined>, string> & {
  onFinish?: () => void
}

const windowWidth = Dimensions.get('window').width

// TODO: rename to DeFiStakeWizardScreen
function DeFiStakeScreen({ onFinish }: Props) {
  const carouselRef = useRef<any>(null)
  const [activeSlideIndex, setActiveSlideIndex] = useState(0)
  const [amount, setAmount] = useState<string | undefined>(undefined)

  const { viewer } = useApp()
  const wallet = Utils.User.getWallet(viewer, Coin.CAKE)

  const { data: stakeData } = useQuery(stakeByPoolAndWalletQuery, {
    variables: { pool: StakingPool.AutoCAKE, walletId: wallet?.id },
    fetchPolicy: 'cache-and-network',
    skip: !wallet?.id,
    onError: () => {},
  })

  useEffect(() => {
    const activeWizard = stakeData?.stakeByPoolAndWallet?.activeWizard
    if (!activeWizard) return

    if (activeWizard.internalFeeCollected) {
      setAmount(activeWizard.amount.toString())
      setActiveSlideIndex(2)
      carouselRef.current?.snapToItem(2, false)
    }
  }, [stakeData])

  const pages = [
    {
      title: 'Swap',
      render: (
        <SwapTab
          onFinish={() => {
            carouselRef.current?.snapToItem(1, true)
          }}
        />
      ),
    },
    {
      title: 'Unlock staking',
      render: (
        <UnlockStakingTab
          onFinish={(unlockedAmount) => {
            setAmount(unlockedAmount)
            carouselRef.current?.snapToItem(2, true)
          }}
        />
      ),
    },
    {
      title: 'Stake',
      render: <StakeTab amount={amount} onFinish={onFinish} />,
    },
  ]

  const renderItem = useCallback(({ item }) => <Column>{item.render}</Column>, [])

  return (
    <Column stretch>
      <DeFiStakePagination activeSlideIndex={activeSlideIndex} data={pages} />
      <Carousel
        containerCustomStyle={{
          flexGrow: 1,
        }}
        data={pages}
        inactiveSlideOpacity={1}
        inactiveSlideScale={1}
        itemWidth={windowWidth}
        ref={carouselRef}
        renderItem={renderItem}
        scrollEnabled={false}
        sliderWidth={windowWidth}
        enableMomentum
        enableSnap
        onSnapToItem={setActiveSlideIndex}
      />
    </Column>
  )
}

export default DeFiStakeScreen
