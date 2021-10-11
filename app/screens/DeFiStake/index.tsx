import React, { useCallback, useRef, useState } from 'react'
import { Dimensions } from 'react-native'
import { StackScreenProps } from '@react-navigation/stack'
import Carousel from 'react-native-snap-carousel'

import { Column } from 'components/ui'

import StakeTab from './Tabs/Stake'
import SwapTab from './Tabs/Swap'
import UnlockStakingTab from './Tabs/UnlockStaking'
import DeFiStakePagination from './Pagination'

type Props = StackScreenProps<Record<string, any | undefined>, string> & {
  onFinish?: (result: any) => void
}

const windowWidth = Dimensions.get('window').width

function DeFiStakeScreen({ onFinish }: Props) {
  const carouselRef = useRef<any>(null)
  const [activeSlideIndex, setActiveSlideIndex] = React.useState(0)
  const [amount, setAmount] = useState<string | undefined>(undefined)

  const handleDemoFinish = useCallback((stake) => {
    console.log({ stake })
  }, [])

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
      render: <StakeTab amount={amount} onFinish={handleDemoFinish} />,
    },
  ]

  const renderItem = ({ item }) => <Column>{item.render}</Column>

  return (
    <>
      <Column fullHeight>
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
    </>
  )
}

export default DeFiStakeScreen
