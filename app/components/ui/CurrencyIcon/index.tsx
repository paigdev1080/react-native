import React, { useMemo } from 'react'
import { pick } from '@styled-system/props'
import { MarginProps } from 'styled-system'

import BitcoinIcon from 'assets/images/icons/coins/bitcoin.svg'
import EthereumIcon from 'assets/images/icons/coins/ethereum.svg'

import { COIN } from 'constants/wallet'

import { Column } from 'components/ui/View'

import CakeIcon from './Cake'
import { Placeholder } from './styles'
import TronIcon from './Tron'
import USDTIcon from './USDT'
import { SizeProps } from './utils'

type Props = MarginProps &
  SizeProps & {
    coin?: App.Coin
  }

function CurrencyIcon({ coin, size, ...rest }: Props) {
  const content = useMemo(() => {
    switch (coin) {
      case COIN.bitcoin:
        return <BitcoinIcon />
      case COIN.cake:
        return <CakeIcon size={size} />
      case COIN.ethereum:
        return <EthereumIcon />
      case COIN.tron:
        return <TronIcon size={size} />
      case COIN.usdt:
        return <USDTIcon size={size} />
      default:
        return <Placeholder size={size} />
    }
  }, [coin, size])

  return <Column {...pick(rest)}>{content}</Column>
}

CurrencyIcon.defaultProps = {
  coin: COIN.bitcoin,
}

export default CurrencyIcon
