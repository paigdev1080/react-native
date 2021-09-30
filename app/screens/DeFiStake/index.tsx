import React from 'react'
import { StackScreenProps } from '@react-navigation/stack'

import StakeTab from './Tabs/Stake'
import SwapTab from './Tabs/Swap'
import UnlockStakingTab from './Tabs/UnlockStaking'

type Props = StackScreenProps<Record<string, any | undefined>, string>

function DeFiStakeScreen({ ...rest }: Props) {
  return <SwapTab />
}

export default DeFiStakeScreen
