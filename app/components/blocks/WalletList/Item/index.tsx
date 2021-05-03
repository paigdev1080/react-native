import React from 'react'
import numeral from 'numeral'
import { WidthProps } from 'styled-system'

import { walletBitcoinIcon, walletEthereumIcon, walletUnknownIcon } from 'assets/images'

import { COIN } from 'constants/wallet'

import { useWalletBalance } from 'services/wallet/balance'

import { Icon, Row, Text } from 'components/ui'

import { Circle, Container } from './styles'

type Props = WidthProps & {
  disabled?: boolean
  wallet: Api.Wallet
  onPress?: () => void
}

const COIN_ICON_HASH = {
  [COIN.bitcoin]: walletBitcoinIcon,
  [COIN.ethereum]: walletEthereumIcon,
  [COIN.tron]: walletUnknownIcon,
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

  const icon = COIN_ICON_HASH[wallet.coin] || walletUnknownIcon
  const name = COIN_NAME_HASH[wallet.coin] || 'Unknown' // TODO: localize
  const symbol = COIN_SYMBOL_HASH[wallet.coin] || '???' // TODO: localize

  return (
    <Container coin={wallet.coin} disabled={disabled} p={3} width={width} onPress={onPress}>
      <Circle top />
      <Circle bottom />

      <Row alignCenter>
        <Icon glyph={icon} size={16} />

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
    </Container>
  )
}

WalletListItem.defaultProps = {
  disabled: false,
  onPress: undefined,
}

export default WalletListItem
