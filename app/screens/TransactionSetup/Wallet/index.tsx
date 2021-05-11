import React from 'react'
import numeral from 'numeral'

import { chevronRightIcon } from 'assets/images'

import { COIN } from 'constants/wallet'

import useWalletBalance from 'services/wallet/balance'

import { Column, CurrencyIcon, Icon, Row, Text } from 'components/ui'

import { Circle, Container } from './styles'

type Props = {
  disabled?: boolean
  wallet?: Api.Wallet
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

// NOTE: partial copy/paste of WalletListItem
function TransactionSetupScreenWallet({ disabled, wallet, onPress }: Props) {
  const { balance } = useWalletBalance(wallet)

  if (!wallet) return null

  const name = COIN_NAME_HASH[wallet.coin] || 'Unknown' // TODO: localize
  const symbol = COIN_SYMBOL_HASH[wallet.coin] || '???' // TODO: localize

  return (
    <Container coin={wallet.coin} disabled={disabled} p={4} onPress={onPress}>
      <Column stretch>
        <Circle right={-11} top={-54} />
        <Circle right={-38} top={31} />

        <Row alignCenter>
          <CurrencyIcon coin={wallet.coin} size={20} />
          <Text color="textContrast" fontSize={2} ml={3} numberOfLines={1} bold stretch>
            {name}
          </Text>
        </Row>

        <Row mt={3} alignCenter>
          <Text color="textContrast" fontSize={5} semiBold>
            {numeral(balance).format('0,0.0000[00000]')}
          </Text>
          <Text color="textContrast" fontSize={0} ml={2} semiBold>
            {symbol}
          </Text>
        </Row>

        <Text color="textContrast" ellipsizeMode="head" mt={2} numberOfLines={1} semiBold>
          {wallet.address}
        </Text>
      </Column>

      <Column ml={5} justifyCenter>
        <Icon glyph={chevronRightIcon} height={16} width={9} />
      </Column>
    </Container>
  )
}

TransactionSetupScreenWallet.defaultProps = {
  disabled: false,
  wallet: undefined,
  onPress: undefined,
}

export default TransactionSetupScreenWallet
