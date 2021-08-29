import React from 'react'
import { pick } from '@styled-system/props'

import { COIN_NAME } from 'constants/wallet'

import { CurrencyIcon, Text } from 'components/ui'

import { Container, ContainerProps } from './styles'

type Props = ContainerProps & {
  coin?: App.Coin
}

function WalletAddCoinButton({ coin, onPress, ...rest }: Props) {
  return (
    <Container {...pick(rest)} onPress={onPress}>
      {coin ? (
        <>
          <CurrencyIcon coin={coin} />
          <Text ml={2} semiBold>
            {COIN_NAME[coin]}
          </Text>
        </>
      ) : (
        <Text color="textSecondary" ml={3}>
          Select coin
        </Text>
      )}
    </Container>
  )
}

export default WalletAddCoinButton
