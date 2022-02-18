import React from 'react'

import { emptyDeFiImage } from 'assets/images'

import { Column, Image, StatusBar, Text } from 'components/ui'

import Button from '../Header/Button'

type Props = {
  onPress?: () => void
}

function DeFiScreenEmptyState({ onPress }: Props) {
  return (
    <Column px={8} alignCenter justifyCenter stretch>
      <StatusBar barStyle="dark-content" />

      <Image mt={6} size={110} source={emptyDeFiImage} />
      <Text color="textPrimary" fontSize={1} pb={5} pt={6} alignCenter>
        You don&apos;t have any coins staked yet. {'\n'}
        <Text semiBold>Let&apos;s stake something!</Text>
      </Text>
      <Button title="+ Stake Coin" onPress={onPress} />
    </Column>
  )
}

export default DeFiScreenEmptyState
