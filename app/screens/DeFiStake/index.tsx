import React, { useEffect, useMemo, useState } from 'react'
import { useQuery } from '@apollo/client'
import { StackScreenProps } from '@react-navigation/stack'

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

// TODO: rename to DeFiStakeWizardScreen
function DeFiStakeScreen({ onFinish }: Props) {
  const [activeSlideIndex, setActiveSlideIndex] = useState(0)
  const [amount, setAmount] = useState<string | undefined>(undefined)

  const { viewer } = useApp()
  const wallet = Utils.User.getWallet(viewer, Coin.CAKE)

  const { data: stakeData, loading: stakeLoading } = useQuery(stakeByPoolAndWalletQuery, {
    variables: { pool: StakingPool.AutoCAKE, walletId: wallet?.id },
    fetchPolicy: 'cache-and-network',
    skip: !wallet?.id,
    onError: () => {},
  })

  useEffect(() => {
    const activeWizard = stakeData?.stakeByPoolAndWallet?.activeWizard
    if (activeWizard.internalFeeCollected) {
      setAmount(activeWizard.amount.toString())
      setActiveSlideIndex(2)
    }
  }, [stakeData])

  // TODO: remove this shit
  const pages = useMemo(
    () => [
      {
        title: 'Swap',
      },
      {
        title: 'Unlock staking',
      },
      {
        title: 'Stake',
      },
    ],
    [],
  )

  if (stakeLoading) {
    return null
  }

  return (
    <Column stretch>
      <DeFiStakePagination activeSlideIndex={activeSlideIndex} data={pages} />
      {activeSlideIndex === 0 && (
        <SwapTab
          onFinish={() => {
            setActiveSlideIndex(1)
          }}
        />
      )}
      {activeSlideIndex === 1 && (
        <UnlockStakingTab
          onFinish={(unlockedAmount) => {
            setAmount(unlockedAmount)
            setActiveSlideIndex(2)
          }}
        />
      )}
      {activeSlideIndex === 2 && <StakeTab amount={amount} onFinish={onFinish} />}
    </Column>
  )
}

export default DeFiStakeScreen
