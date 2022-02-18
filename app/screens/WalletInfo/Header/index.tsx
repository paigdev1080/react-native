import React, { useCallback } from 'react'
import Clipboard from '@react-native-clipboard/clipboard'
import numeral from 'numeral'

import capitalize from 'lodash/capitalize'

import { chevronLeftIcon } from 'assets/images'

import { COIN_SYMBOLS } from 'constants/values'

import { showSuccess } from 'services/toast'
import useWalletBalance from 'services/wallet/balance'
import { useTransactionValue } from 'services/wallet/value'

import { CurrencyIcon, Icon, Row, Text } from 'components/ui'

import { BackButton, Container, WalletAddress } from './styles'

type Props = {
  wallet?: Api.Wallet
  onBack?: () => void
}

function WalletInfoScreenHeader({ wallet, onBack }: Props) {
  const { balance } = useWalletBalance(wallet)
  const value = useTransactionValue(balance, wallet?.coin)

  const handleWalletAddressPress = useCallback(() => {
    if (!wallet?.address) return

    Clipboard.setString(wallet.address)
    // TODO: localize
    showSuccess({ title: 'Success', message: 'Wallet address copied' })
    // --
  }, [wallet])

  return (
    <Container>
      <Row>
        <BackButton onPress={onBack}>
          <Icon glyph={chevronLeftIcon} height={14} tintColor="background" width={8} />
          <CurrencyIcon coin={wallet?.coin} ml={3} size={20} />
          <Text color="textContrast" fontSize={2} ml={3} semiBold>
            {capitalize(wallet?.coin)}
          </Text>
        </BackButton>
        <WalletAddress ml={10} onPress={handleWalletAddressPress}>
          <Text color="textContrast" ellipsizeMode="middle" numberOfLines={1}>
            {wallet?.address}
          </Text>
        </WalletAddress>
      </Row>
      <Row ml={5} mt={3} alignCenter justifyBetween>
        <Row alignCenter>
          <Text color="textContrast" fontSize={6} numberOfLines={1} semiBold>
            {numeral(balance).format('0,0.00[00000000]')}
          </Text>
          <Text color="textContrast" ml={2} medium>
            {COIN_SYMBOLS[wallet?.coin]}
          </Text>
        </Row>
        <Text color="textContrast" ml={3} medium>
          ~{numeral(value).format('0,0.00')} USD
        </Text>
      </Row>
    </Container>
  )
}

WalletInfoScreenHeader.defaultProps = {
  wallet: undefined,
  onBack: undefined,
}

export default WalletInfoScreenHeader
