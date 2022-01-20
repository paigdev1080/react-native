import React, { useCallback, useEffect, useState } from 'react'
import { useMutation } from '@apollo/client'
import * as Sentry from '@sentry/react-native'

import stakeMutation from 'graphql/mutations/stake.graphql'
import stakesQuery from 'graphql/queries/stakes.graphql'

import { Coin, NotificationKind, StakingPool } from 'constants/enums'
import { COIN } from 'constants/wallet'

import { useApp } from 'services/app'
import t from 'services/i18n'
import NotificationManager from 'services/NotificationManager'
import { showError, showSuccess } from 'services/toast'
import TokensService from 'services/tokens'
import { useWalletConnect } from 'services/walletconnect'
import { getCAKEInfo, isCakeVaultAmountAllowed } from 'services/web3/contracts'

import Utils from 'utils'

import { AllowStakeModal } from 'screens/DeFiStake/Modals'

import { Button, Column, Row, Text } from 'components/ui'
import CancelStakeModal from "../../Modals/CancelStakeModal";
import {NavigationHelpers, ParamListBase, StackActions} from "@react-navigation/native";
import {BottomTabNavigationEventMap} from "@react-navigation/bottom-tabs/lib/typescript/src/types";
import EventEmitter from "events";

type Props = {
  amount?: string
  onFinish?: () => void
  navigation?: NavigationHelpers<ParamListBase, BottomTabNavigationEventMap>,
  cancelStakeVisibleEmitter?: EventEmitter
}

function StakeTab({ amount, onFinish, navigation, cancelStakeVisibleEmitter }: Props) {
  const [loading, setLoading] = useState(false)
  const [balance, setBalance] = useState('0')
  const [cakeUsdt, setCakeUsdt] = useState(0)
  const [allowanceModalVisible, setAllowanceModalVisible] = useState(false)

  const [completeStake] = useMutation(stakeMutation, { refetchQueries: [{ query: stakesQuery }] })
  const { viewer } = useApp()
  const { approveStake, stake } = useWalletConnect()
  const walletAddress = Utils.User.getWallet(viewer, Coin.CAKE)?.address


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
    if (walletAddress) {
      getCAKEInfo(walletAddress).then((result) => {
        setBalance(result.currentBalance)
      })
    }

    TokensService.getTokenInfo(Coin.CAKE).then((result) => {
      setCakeUsdt(Number(result?.price ?? 0))
    })
  }, [walletAddress])

  useEffect(() => {
    NotificationManager.onNotification(NotificationKind.StakeCompleted, (kind) => {
      if (kind === NotificationKind.StakeCompleted) {
        showSuccess({
          title: 'Success',
          message: 'Staking confirmed',
        })
        onFinish?.()
        return
      }

      showError({
        title: t('common.toastMessage.error.title'),
        message: 'Something went wrong',
      })
      setLoading(false)
    })

    return () => {
      NotificationManager.offNotification(NotificationKind.StakeCompleted)
    }
  }, [onFinish])

  const handleAction = useCallback(async () => {
    const wallet = Utils.User.getWallet(viewer, COIN.cake)
    if (!amount || !wallet) return

    try {
      setLoading(true)

      const stakingAllowed = await isCakeVaultAmountAllowed(wallet.address, amount)
      if (!stakingAllowed) {
        setAllowanceModalVisible(true)
        return
      }

      const transactionId = await stake(amount)
      Sentry.captureMessage(JSON.stringify({ event: 'stake', transactionId }))
      const stakeResult = await completeStake({
        variables: {
          walletId: wallet.id,
          pool: StakingPool.AutoCAKE,
          txId: transactionId,
        },
      })

      const resultStake = stakeResult?.data?.stake
      if (resultStake && !resultStake.activeWizard) {
        showSuccess({
          title: 'Success',
          message: 'Staking confirmed',
        })
        onFinish?.()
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
  }, [amount, completeStake, stake, viewer, onFinish])

  const handleAllowanceModalFinish = useCallback(
    async (confirmation: boolean) => {
      setAllowanceModalVisible(false)
      if (!confirmation) {
        setLoading(false)
      }

      try {
        await approveStake()
      } catch (error) {
        showError({
          title: t('common.toastMessage.error.title'),
          message: Utils.Error.formatMessage(error.message),
        })
      } finally {
        setLoading(false)
      }
    },
    [approveStake],
  )

  return (
    <Column justifyBetween stretch>
      <Column px={5}>
        {/* Balance */}
        <Row justifyCenter noShrink>
          <Column stretch>
            <Text color="textDustyGrey" fontSize={1}>
              Balance
            </Text>
          </Column>
          <Column stretch>
            <Text fontSize={1} semiBold>
              {Utils.Currency.format(balance, 'long')} CAKE
            </Text>
            <Column pb={1} pt={2} />
            <Text color="textDustyGrey" fontSize={1}>
              = {Utils.Currency.format(Number(balance) * cakeUsdt, 'short')} USD
            </Text>
          </Column>
        </Row>

        {/* Amount staking */}
        <Row mt={6} justifyCenter noShrink>
          <Column stretch>
            <Text color="textDustyGrey" fontSize={1}>
              Amount staking
            </Text>
          </Column>
          <Column stretch>
            <Text fontSize={1} semiBold>
              {Utils.Currency.format(amount, 'long')} CAKE
            </Text>
            <Column pb={1} pt={2} />
            <Text color="textDustyGrey" fontSize={1}>
              = {Utils.Currency.format(Number(amount) * cakeUsdt, 'short')} USD
            </Text>
          </Column>
        </Row>

        {/* Total */}
        <Row mt={6} justifyCenter noShrink>
          <Column stretch>
            <Text color="textDustyGrey" fontSize={1}>
              Total
            </Text>
          </Column>
          <Column stretch>
            <Text fontSize={1} semiBold>
              {Utils.Currency.format(Number(amount) + Number(balance), 'long')} CAKE
            </Text>
            <Column pb={1} pt={2} />
            <Text color="textDustyGrey" fontSize={1}>
              = {Utils.Currency.format((Number(amount) + Number(balance)) * cakeUsdt, 'short')} USD
            </Text>
          </Column>
        </Row>
      </Column>
      <Column px={5}>
        <Button loading={loading} title="CONFIRM STAKE" onPress={handleAction} />
      </Column>
      <AllowStakeModal visible={allowanceModalVisible} onFinish={handleAllowanceModalFinish} />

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

export default StakeTab
