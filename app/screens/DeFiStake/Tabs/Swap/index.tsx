import React, { useCallback, useEffect, useState } from 'react'
import numeral from 'numeral'

import { arrowExchangeIcon } from 'assets/images'

import { Coin } from 'constants/enums'
import { COIN } from 'constants/wallet'

import { useApp } from 'services/app'
import t from 'services/i18n'
import { showError, showSuccess } from 'services/toast'
import { useWalletConnect } from 'services/walletconnect'
import { getUSDTBalance } from 'services/web3/contracts'

import Utils from 'utils'

import { CurrencyAmountInput, CurrencyInput } from 'components/blocks'
import { Button, Column, Icon, Row, Text } from 'components/ui'

import CurrencyCard from './CurrencyCard'

type Props = {
  onFinish?: () => void
}

function SwapTab({ onFinish }: Props) {
  const [swapApproved, setSwapApproved] = useState(false)
  const [amount, setAmount] = useState<string | undefined>(undefined)
  const [balance, setBalance] = useState('0')
  const [loading, setLoading] = useState(false)

  const { viewer } = useApp()
  const { approve, swap } = useWalletConnect()
  const wallet = Utils.User.getWallet(viewer, Coin.CAKE)

  useEffect(() => {
    if (!wallet?.address) return
    getUSDTBalance(wallet.address).then(setBalance)
  }, [wallet])

  const handleAmountPercentageChange = useCallback(
    (percentage) => {
      const balanceNumber = Number(balance)
      if (!balanceNumber || !percentage) return

      setAmount(numeral(balanceNumber * Math.min(0.9999999, percentage)).format('0.0000[00]'))
    },
    [balance],
  )

  const handleSwap = useCallback(async () => {
    if (!amount || !Number(amount)) {
      return
    }

    try {
      setLoading(true)

      if (!swapApproved) {
        const approveTransaction = await approve(amount)

        if (approveTransaction) {
          setSwapApproved(true)
          showSuccess({ title: 'Success', message: 'Swap approved' })
        }

        return
      }

      const swapTransaction = await swap(amount)
      if (swapTransaction) {
        onFinish?.()
      }
    } catch (error) {
      showError({
        title: t('common.toastMessage.error.title'),
        message: Utils.Error.formatMessage(error.message),
      })
    } finally {
      setLoading(false)
    }
  }, [amount, approve, swap, swapApproved, onFinish])

  return (
    <Column justifyBetween stretch>
      <Column px={5}>
        <Text fontSize={3} lineHeight={27} alignCenter bold>
          In order to stake CAKE you{'\n'}need to swap it first
        </Text>

        <Row mb={7} mt={6} alignCenter justifyBetween>
          <CurrencyCard coin={COIN.usdt} />
          <Icon glyph={arrowExchangeIcon} size={28} tintColor="genericControlSecondary" />
          <CurrencyCard coin={COIN.cake} />
        </Row>

        <Column mb={4}>
          <Text fontSize={2} semiBold>
            Amount
          </Text>
          <CurrencyInput
            disabled={loading}
            mt={6}
            title="USDT"
            value={amount}
            onChange={setAmount}
          />
          <Text fontSize={0} mt={5}>
            Balance: {balance}
          </Text>
        </Column>

        <CurrencyAmountInput onChange={handleAmountPercentageChange} />
      </Column>
      <Row px={5}>
        <Button loading={loading} title="SWAP" stretch onPress={handleSwap} />
        <Button loading={loading} ml={3} title="CONTINUE" stretch onPress={onFinish} />
      </Row>
    </Column>
  )
}

export default SwapTab
