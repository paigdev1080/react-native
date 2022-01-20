import React, { useCallback, useEffect, useState } from 'react'
import { useMutation, useQuery } from '@apollo/client'
import * as Sentry from '@sentry/react-native'
import numeral from 'numeral'

import startStakingMutation from 'graphql/mutations/startStaking.graphql'
import unlockStakingMutation from 'graphql/mutations/unlockStaking.graphql'
import stakeByPoolAndWalletQuery from 'graphql/queries/stakeByPoolAndWallet.graphql'

import { Coin, NotificationKind, StakingPool } from 'constants/enums'
import { SYSTEM_FEE } from 'constants/values'
import { COIN } from 'constants/wallet'

import { useApp } from 'services/app'
import t from 'services/i18n'
import NotificationManager from 'services/NotificationManager'
import { showError, showSuccess } from 'services/toast'
import TokensService from 'services/tokens'
import { useWalletConnect } from 'services/walletconnect'
import { getCAKEBalance } from 'services/web3/contracts'

import Utils from 'utils'

import LinkItem from 'screens/DeFiDetails/LinkItem' // TODO: extract
import { UnlockStakeModal } from 'screens/DeFiStake/Modals'

import { CurrencyAmountInput, CurrencyInput } from 'components/blocks'
import { SystemFeeModal } from 'components/blocks/modals'
import { Button, Column, Text } from 'components/ui'
import CancelStakeModal from "../../Modals/CancelStakeModal";
import {NavigationHelpers, ParamListBase, StackActions} from "@react-navigation/native";
import {BottomTabNavigationEventMap} from "@react-navigation/bottom-tabs/lib/typescript/src/types";
import EventEmitter from "events";

type Props = {
  onFinish?: (amount: string) => void,
  navigation?: NavigationHelpers<ParamListBase, BottomTabNavigationEventMap>
  cancelStakeVisibleEmitter?: EventEmitter
}

function UnlockStakingTab({ onFinish, cancelStakeVisibleEmitter, navigation }: Props) {
  const [loading, setLoading] = useState(false)
  const [amount, setAmount] = useState<string | undefined>(undefined)
  const [balance, setBalance] = useState('0')
  const [cakeUsdt, setCakeUsdt] = useState(0)
  const [unlockStakeModalVisible, setUnlockStakeModalVisible] = useState(false)
  const [stakingUnlocked, setStakingUnlocked] = useState(false)
  const [systemFeeModalVisible, setSystemFeeModalVisible] = useState(false)

  const [cancelStakeModalVisible, setCancelStakeModalVisible] = useState(false)

  useEffect(() => {
    cancelStakeVisibleEmitter?.addListener('cancelStakeVisibleChanged', (event) => {
      setCancelStakeModalVisible(event);
    });
  }, [cancelStakeModalVisible]);

  const { viewer } = useApp()
  const { collectFee } = useWalletConnect()
  const wallet = Utils.User.getWallet(viewer, Coin.CAKE)

  const [startStaking] = useMutation(startStakingMutation)
  const [unlockStaking] = useMutation(unlockStakingMutation)
  const { data: stakeData } = useQuery(stakeByPoolAndWalletQuery, {
    variables: { pool: StakingPool.AutoCAKE, walletId: wallet?.id },
    skip: !wallet?.id,
    onError: () => {},
  })

  useEffect(() => {
    if (wallet) {
      getCAKEBalance(wallet.address).then(setBalance)
    }

    TokensService.getTokenInfo(Coin.CAKE).then((result) => {
      setCakeUsdt(Number(result?.price ?? 0))
    })
  }, [wallet])

  useEffect(() => {
    const activeWizard = stakeData?.stakeByPoolAndWallet?.activeWiazrd
    if (!activeWizard) return

    setStakingUnlocked(!!activeWizard.internalFeeCollected)
  }, [stakeData])

  useEffect(() => {
    NotificationManager.onNotification(NotificationKind.StakingUnlocked, (kind) => {
      setLoading(false)
      if (amount && kind === NotificationKind.StakingUnlocked) {
        showSuccess({
          title: 'Success',
          message: 'Staking unlocked',
        })
        onFinish?.(amount)
        return
      }

      showError({
        title: t('common.toastMessage.error.title'),
        message: 'Something went wrong',
      })
    })

    return () => {
      NotificationManager.offNotification(NotificationKind.StakingUnlocked)
    }
  }, [amount, onFinish])

  const handleUnlockStaking = useCallback(async () => {
    setUnlockStakeModalVisible(false)

    const amountNumber = Number(amount)
    if (!amount || !amountNumber) {
      return
    }

    try {
      setLoading(true)

      const fixedAmount = amountNumber.toFixed(12)
      const transactionId = await collectFee(fixedAmount)
      Sentry.captureMessage(JSON.stringify({ event: 'collectFee', transactionId }))
      const walletId = Utils.User.getWallet(viewer, COIN.cake)?.id
      await startStaking({
        variables: {
          walletId,
          pool: StakingPool.AutoCAKE,
          amount: Number(fixedAmount),
        },
      })
      const unlockResult = await unlockStaking({
        variables: {
          walletId,
          pool: StakingPool.AutoCAKE,
          txId: transactionId,
        },
      })

      if (unlockResult?.data?.unlockStaking?.internalFeeCollected) {
        showSuccess({
          title: 'Success',
          message: 'Staking unlocked',
        })
        onFinish?.(fixedAmount)
      } else {
        showSuccess({
          title: 'Please wait',
          message: 'Processing transaction',
        })
      }
    } catch (error) {
      setLoading(false)
      Sentry.captureException({ user: viewer, error })
      showError({
        title: t('common.toastMessage.error.title'),
        message: Utils.Error.formatMessage(error.message),
      })
    }
  }, [amount, collectFee, startStaking, unlockStaking, viewer, onFinish])

  const handleCancelStaking = useCallback(() => {
    setCancelStakeModalVisible(false);
    navigation?.dispatch({ ...StackActions.pop() })
  }, []);

  const handleAmountPercentageChange = useCallback(
    (percentage) => {
      const balanceNumber = Number(balance)
      if (!balanceNumber || !percentage) return

      setAmount(numeral(balanceNumber * Math.min(0.9999999, percentage)).format('0.0000[00]'))
    },
    [balance],
  )

  const handleAction = useCallback(async () => {
    if (!stakingUnlocked) {
      setUnlockStakeModalVisible(true)
      return
    }
    if (!amount) return

    onFinish?.(amount)
  }, [amount, stakingUnlocked, onFinish])

  return (
    <Column justifyBetween stretch>
      <Column px={5}>
        <Text fontSize={2} semiBold>
          Amount
        </Text>
        <CurrencyInput
          disabled={loading}
          exchangeRate={cakeUsdt}
          mt={6}
          title="CAKE"
          value={amount}
          onChange={setAmount}
        />
        <Text fontSize={0} mb={6} mt={5}>
          Balance: {numeral(balance).format('0.0000[00]')}
        </Text>
        <CurrencyAmountInput disabled={loading} onChange={handleAmountPercentageChange} />
        <LinkItem
          mt={5}
          text={`SappChat Fee: ${numeral(SYSTEM_FEE).format('0%')}`}
          onPress={() => {
            setSystemFeeModalVisible(true)
          }}
        />
      </Column>
      <Column px={5}>
        <Text>{ cancelStakeModalVisible }</Text>
        <Button
          disabled={!Number(amount)}
          loading={loading}
          title={stakingUnlocked ? '+STAKE' : 'UNLOCK STAKING'}
          onPress={handleAction}
        />
      </Column>
      <UnlockStakeModal
        amount={Number(amount)}
        visible={unlockStakeModalVisible}
        onAction={handleUnlockStaking}
        onClose={() => {
          setUnlockStakeModalVisible(false)
        }}
      />
      <CancelStakeModal
        visible={cancelStakeModalVisible}
        onAction={handleCancelStaking}
        onClose={() => {
          setCancelStakeModalVisible(false)
        }}
      />
      <SystemFeeModal
        visible={systemFeeModalVisible}
        onHide={() => {
          setSystemFeeModalVisible(false)
        }}
      />
    </Column>
  )
}

export default UnlockStakingTab
