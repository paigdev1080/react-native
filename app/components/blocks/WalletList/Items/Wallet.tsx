import React from 'react'
import numeral from 'numeral'
import { WidthProps } from 'styled-system'

import { COIN } from 'constants/wallet'

import useWalletBalance from 'services/wallet/balance'

import { CurrencyIcon, Row, Text } from 'components/ui'

import { Circle, WalletContainer } from './styles'

type Props = WidthProps & {
  disabled?: boolean
  wallet: Api.Wallet
  onPress?: () => void
}

// TODO: localize
const COIN_NAME_HASH = {
  [COIN.bitcoin]: 'Bitcoin',
  [COIN.ethereum]: 'Ethereum',
  [COIN.tron]: 'Tron',
}

const COIN_SYMBOL_HASH = {
  [COIN.bitcoin]: 'BTC',
  [COIN.ethereum]: 'ETH',
  [COIN.tron]: 'TRX',
}

function WalletListItem({ disabled, wallet, width, onPress }: Props) {
  const { balance } = useWalletBalance(wallet)

  if (!wallet) return null

  const name = COIN_NAME_HASH[wallet.coin] || 'Unknown' // TODO: localize
  const symbol = COIN_SYMBOL_HASH[wallet.coin] || '???' // TODO: localize

  return (
    <WalletContainer coin={wallet.coin} disabled={disabled} p={3} width={width} onPress={onPress}>
      <Circle top />
      <Circle bottom />

      <Row alignCenter>
        <CurrencyIcon coin={wallet.coin} size={16} />
        <Text color="textContrast" ml={3} numberOfLines={1} bold stretch>
          {name}
        </Text>
      </Row>

      <Row alignCenter stretch>
        <Text color="textContrast" fontSize={2} numberOfLines={1} bold stretch>
          {numeral(balance).format('0,0.0000[00000]')}
        </Text>

        <Text color="textContrast" fontSize={0} ml={2} medium>
          {symbol}
        </Text>
      </Row>

      <Text color="textContrast" ellipsizeMode="head" numberOfLines={1} medium>
        {wallet.address}
      </Text>
    </WalletContainer>
  )
}

WalletListItem.defaultProps = {
  disabled: false,
  onPress: undefined,
}

export default WalletListItem
