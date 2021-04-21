import React from 'react'
import { WidthProps } from 'styled-system'

import { walletBitcoinIcon, walletEthereumIcon, walletUnknownIcon } from 'assets/images'

import { CoinType } from 'constants/wallet'

import { Icon, Row, Text } from 'components/ui'

import { Circle, Container } from './styles'

type Props = WidthProps & {
  wallet: App.Wallet
}

const COIN_ICON_HASH = {
  [CoinType.bitcoin]: walletBitcoinIcon,
  [CoinType.ethereum]: walletEthereumIcon,
  [CoinType.tron]: walletUnknownIcon,
}

// TODO: localize
const COIN_NAME_HASH = {
  [CoinType.bitcoin]: 'Bitcoin',
  [CoinType.ethereum]: 'Ethereum',
  [CoinType.tron]: 'Tron',
}

const COIN_SYMBOL_HASH = {
  [CoinType.bitcoin]: 'BTC',
  [CoinType.ethereum]: 'ETH',
  [CoinType.tron]: 'TRX',
}

function WalletListItem({ wallet, width }: Props) {
  const renderCoinInfo = () => {
    const icon = COIN_ICON_HASH[wallet.coin] || walletUnknownIcon
    const name = COIN_NAME_HASH[wallet.coin] || 'Unknown' // TODO: localize

    return (
      <Row alignCenter>
        <Icon glyph={icon} size={16} />

        <Text color="textContrast" ml={3} numberOfLines={1} bold stretch>
          {name}
        </Text>
      </Row>
    )
  }

  const renderCurrentBalance = () => {
    const symbol = COIN_SYMBOL_HASH[wallet.coin] || '???' // TODO: localize

    return (
      <Row alignCenter>
        <Text color="textContrast" fontSize={2} bold>
          0.0000
        </Text>

        <Text color="textContrast" fontSize={0} ml={2} medium>
          {symbol}
        </Text>
      </Row>
    )
  }

  return (
    <Container coin={wallet.coin} p={3} width={width}>
      <Circle top />
      <Circle bottom />

      {renderCoinInfo()}
      {renderCurrentBalance()}

      <Text color="textContrast" numberOfLines={1} medium>
        {wallet.address}
      </Text>
    </Container>
  )
}

export default WalletListItem
