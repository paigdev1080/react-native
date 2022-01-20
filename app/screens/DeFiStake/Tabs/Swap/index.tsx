import React, { useCallback, useEffect, useState } from 'react'
import * as Sentry from '@sentry/react-native'
import numeral from 'numeral'

import { arrowExchangeIcon } from 'assets/images'

import { Coin } from 'constants/enums'
import { COIN } from 'constants/wallet'

import { useApp } from 'services/app'
import t from 'services/i18n'
import { showError, showSuccess } from 'services/toast'
import { useWalletConnect } from 'services/walletconnect'
import { getCAKEBalance, getUSDTBalance } from 'services/web3/contracts'

import Utils from 'utils'

import { CurrencyAmountInput, CurrencyInput } from 'components/blocks'
import { Button, Column, Icon, Row, Text } from 'components/ui'

import CurrencyCard from './CurrencyCard'
import {NavigationHelpers, ParamListBase, StackActions} from "@react-navigation/native";
import CancelStakeModal from "../../Modals/CancelStakeModal";
import {BottomTabNavigationEventMap} from "@react-navigation/bottom-tabs/lib/typescript/src/types";
import EventEmitter from "events";


type Props = {
  onFinish?: () => void
  navigation?: NavigationHelpers<ParamListBase, BottomTabNavigationEventMap>
  cancelStakeVisibleEmitter?: EventEmitter
}

function SwapTab({ onFinish, navigation, cancelStakeVisibleEmitter }: Props) {
  const [swapApproved, setSwapApproved] = useState(false)
  const [amount, setAmount] = useState<string | undefined>(undefined)
  const [usdtBalance, setUSDTBalance] = useState('0')
  const [cakeBalance, setCakeBalance] = useState('0')
  const [loading, setLoading] = useState(false)

  const { viewer } = useApp()
  const { approve, swap } = useWalletConnect()
  const wallet = Utils.User.getWallet(viewer, Coin.CAKE)

  const [cancelStakeModalVisible, setCancelStakeModalVisible] = useState(false)
  useEffect(() => {
    cancelStakeVisibleEmitter?.addListener('cancelStakeVisibleChanged', (event) => {
      setCancelStakeModalVisible(event);
    });
  }, [cancelStakeModalVisible]);
  const handleCancelStaking = useCallback(() => {
    setCancelStakeModalVisible(false);
    navigation?.dispatch({ ...StackActions.pop() })
  }, []);


  useEffect(() => {
    if (!wallet?.address) return
    getUSDTBalance(wallet.address).then(setUSDTBalance)
    getCAKEBalance(wallet.address).then(setCakeBalance)
  }, [wallet])

  const handleAmountPercentageChange = useCallback(
    (percentage) => {
      const balanceNumber = Number(usdtBalance)
      if (!balanceNumber || !percentage) return

      setAmount(numeral(balanceNumber * Math.min(0.9999999, percentage)).format('0.0000[00]'))
    },
    [usdtBalance],
  )

  const handleSwap = useCallback(async () => {
    if (!amount || !Number(amount)) {
      return
    }

    try {
      setLoading(true)

      if (!swapApproved) {
        const approveTransaction = await approve(amount)
        Sentry.captureMessage(
          JSON.stringify({ event: 'approveSwap', transactionId: approveTransaction }),
        )
        if (approveTransaction) {
          setSwapApproved(true)
          showSuccess({ title: 'Success', message: 'Swap approved' })
        }

        return
      }

      const swapTransaction = await swap(amount)
      Sentry.captureMessage(JSON.stringify({ event: 'swap', transactionId: swapTransaction }))
      if (swapTransaction) {
        onFinish?.()
      }
    } catch (error) {
      Sentry.captureException({ user: viewer, error })
      showError({
        title: t('common.toastMessage.error.title'),
        message: Utils.Error.formatMessage(error.message),
      })
    } finally {
      setLoading(false)
    }
  }, [amount, approve, swap, swapApproved, viewer, onFinish])

  return (
    <Column justifyBetween stretch>
      <Column px={5}>
        <Text fontSize={3} lineHeight={27} alignCenter bold>
          In order to stake CAKE you{'\n'}need to swap it first
        </Text>

        <Row mb={7} mt={6} alignCenter justifyBetween>
          <Column alignCenter>
            <CurrencyCard coin={COIN.usdt} />
            <Text mt={3}>{Utils.Currency.format(usdtBalance, 'long')}</Text>
          </Column>
          <Icon glyph={arrowExchangeIcon} size={28} tintColor="genericControlSecondary" />
          <Column alignCenter>
            <CurrencyCard coin={COIN.cake} />
            <Text mt={3}>{Utils.Currency.format(cakeBalance, 'long')}</Text>
          </Column>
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
        </Column>

        <CurrencyAmountInput onChange={handleAmountPercentageChange} />
      </Column>
      <Row px={5}>
        <Button loading={loading} title="SWAP" stretch onPress={handleSwap} />
        <Button loading={loading} ml={3} title="CONTINUE" stretch onPress={onFinish} />
      </Row>

      <CancelStakeModal
        visible={cancelStakeModalVisible}
        onAction={handleCancelStaking}
        onClose={() => {
          setCancelStakeModalVisible(false)
        }}
      />
    </Column>
  )
}

export default SwapTab
