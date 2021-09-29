import React from 'react'
import { StackScreenProps } from '@react-navigation/stack'

import { Text } from 'components/ui'

type Props = StackScreenProps<Record<string, any | undefined>, string>

function DeFiStakeScreen({ ...rest }: Props) {
  return <Text>DeFiStakeScreen</Text>
}

export default DeFiStakeScreen
