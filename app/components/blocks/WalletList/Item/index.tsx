import React from 'react'

import { Container, ContainerProps } from './styles'

type Props = ContainerProps & {
  wallet: App.Wallet
}

function WalletListItem({ wallet, width }: Props) {
  return <Container coin={wallet.coin} width={width} />
}

export default WalletListItem
