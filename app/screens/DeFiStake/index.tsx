import React from 'react'
import { StackScreenProps } from '@react-navigation/stack'

import StakeTab from './Tab/Stake'
import SwapTab from './Tab/Swap'
import UnlockStakingTab from './Tab/UnlockStaking'

type Props = StackScreenProps<Record<string, any | undefined>, string>

function DeFiStakeScreen({ ...rest }: Props) {
  return <SwapTab />
}

export default DeFiStakeScreen
