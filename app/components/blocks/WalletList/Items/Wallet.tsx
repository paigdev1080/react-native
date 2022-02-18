import React from 'react'
import numeral from 'numeral'
import { WidthProps } from 'styled-system'

import { COIN_NAME, COIN_SYMBOL } from 'constants/wallet'

import useWalletBalance from 'services/wallet/balance'

import { CurrencyIcon, Row, Text } from 'components/ui'

import { Circle, WalletContainer } from './styles'

type Props = WidthProps & {
  disabled?: boolean
  wallet: Api.Wallet
  onLongPress?: () => void
  onPress?: () => void
}

function WalletListItem({ disabled, wallet, width, onLongPress, onPress }: Props) {
  const { balance } = useWalletBalance(wallet)

  if (!wallet) return null

  const name = COIN_NAME[wallet.coin] || 'Unknown' // TODO: localize
  const symbol = COIN_SYMBOL[wallet.coin] || '???' // TODO: localize

  return (
    <WalletContainer
      coin={wallet.coin}
      disabled={disabled}
      p={3}
      width={width}
      onLongPress={onLongPress}
      onPress={onPress}
    >
      <Circle top />
      <Circle bottom />

      <Row alignCenter>
        <CurrencyIcon coin={wallet.coin} size={16} />
        <Text color="textContrast" ml={3} numberOfLines={1} semiBold stretch>
          {name}
        </Text>
      </Row>

      <Row alignCenter stretch>
        <Text color="textContrast" fontSize={2} numberOfLines={1} semiBold stretch>
          {numeral(balance).format('0,0.0000[00]')}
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
  onLongPress: undefined,
  onPress: undefined,
}

export default WalletListItem
