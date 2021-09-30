import React, { useRef } from 'react'
import { Dimensions } from 'react-native'
import { StackScreenProps } from '@react-navigation/stack'
import Carousel from 'react-native-snap-carousel'

import { Column } from 'components/ui'

import StakeTab from './Tabs/Stake'
import SwapTab from './Tabs/Swap'
import UnlockStakingTab from './Tabs/UnlockStaking'
import { UnlockStakeModal } from './Modals'
import DeFiStakePagination from './Pagination'

type Props = StackScreenProps<Record<string, any | undefined>, string> & {
  onConfirmStake: () => void
}

const windowWidth = Dimensions.get('window').width

function DeFiStakeScreen({ onConfirmStake, ...rest }: Props) {
  const carouselRef = useRef(null)
  const [unlockStakModal, setUnlockStakModal] = React.useState(false)
  const [dummy, setDummy] = React.useState(false)
  const [activeSlideIndex, setActiveSlideIndex] = React.useState(0)

  const pages = [
    {
      title: 'Swap',
      render: (
        <SwapTab
          onSwapPress={() => {
            carouselRef?.current?.snapToItem(1, true)
          }}
        />
      ),
    },
    {
      title: 'Unlock staking',
      render: (
        <UnlockStakingTab
          onUnlockPress={() => {
            if (!dummy) {
              setUnlockStakModal(true)
            } else {
              carouselRef?.current?.snapToItem(2, true)
            }
          }}
        />
      ),
    },
    {
      title: 'Stake',
      render: <StakeTab onConfirmStakePress={onConfirmStake} />,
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
          onSnapToItem={(index) => {
            setActiveSlideIndex(index)
          }}
        />
      </Column>
      <UnlockStakeModal
        loading={false}
        visible={unlockStakModal}
        onAction={() => {
          setDummy(true)
          setUnlockStakModal(false)
        }}
        onClose={() => {
          setUnlockStakModal(false)
        }}
      />
    </>
  )
}

export default DeFiStakeScreen
