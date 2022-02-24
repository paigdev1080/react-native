import React from 'react'
import numeral from 'numeral'
import { WidthProps } from 'styled-system'

import { COIN_NAME, COIN_SYMBOL } from 'constants/wallet'

import useWalletBalance from 'services/wallet/balance'

import { Column, CurrencyIcon, Row, Text } from 'components/ui'

import { ChevronIcon, IconContainer, WalletContainer } from './styles'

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
      width={width}
      onLongPress={onLongPress}
      onPress={onPress}
    >
      <Row ml={5} mr={6} alignCenter stretch>
        <IconContainer coin={wallet.coin}>
          <CurrencyIcon coin={wallet.coin} size={24} />
        </IconContainer>
        <Column px={3} stretch>
          <Row alignCenter>
            <Text color="text" fontSize={2} numberOfLines={1} semiBold>
              {numeral(balance).format('0,0.0000[00]')}
            </Text>

            <Text color="text" fontSize={0} ml={2}>
              {symbol}
            </Text>
          </Row>
          <Text color="textSecondary" ellipsizeMode="head" numberOfLines={1} width={200} medium>
            {wallet.address}
          </Text>
        </Column>
        <ChevronIcon />
      </Row>

      <Row backgroundColor="background" height="2px" fullWidth />
    </WalletContainer>
  )
}

WalletListItem.defaultProps = {
  disabled: false,
  onLongPress: undefined,
  onPress: undefined,
}

export default WalletListItem
