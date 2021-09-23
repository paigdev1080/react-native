import React from 'react'
import { StackScreenProps } from '@react-navigation/stack'

import { Text } from 'components/ui'

type Props = StackScreenProps<Record<string, any | undefined>, string>

function DeFiDetailScreen({ ...rest }: Props) {
  return <Text>Text</Text>
}

export default DeFiDetailScreen
