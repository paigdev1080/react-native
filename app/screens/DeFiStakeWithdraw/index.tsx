import React, { useCallback, useEffect, useState } from 'react'
import { Keyboard, Pressable } from 'react-native'
import { useMutation, useQuery } from '@apollo/client'
import { StackScreenProps } from '@react-navigation/stack'
import * as Sentry from '@sentry/react-native'
import { DateTime } from 'luxon'
import numeral from 'numeral'

import unstakeMutation from 'graphql/mutations/unstake.graphql'
import stakeByPoolAndWalletQuery from 'graphql/queries/stakeByPoolAndWallet.graphql'

import { Coin, NotificationKind, StakingPool } from 'constants/enums'
import { DEMO_WALLET_ADDRESS } from 'constants/values'

import { useApp } from 'services/app'
import t from 'services/i18n'
import NotificationManager from 'services/NotificationManager'
import { showError, showSuccess } from 'services/toast'
import TokensService from 'services/tokens'
import { useWalletConnect } from 'services/walletconnect'
import { getCAKEInfo } from 'services/web3/contracts'

import Utils from 'utils'

import LinkItem from 'screens/DeFiDetails/LinkItem' // TODO: extract !!!

import { CurrencyAmountInput, CurrencyInput } from 'components/blocks'
import { Button, Column, Text } from 'components/ui'

type Props = StackScreenProps<Record<string, any | undefined>, string> & {
  onFinish?: () => void
}

function DeFiStakeWithdrawScreen({ route, onFinish }: Props) {
  const [loading, setLoading] = useState(false)
  const [info, setInfo] = useState<any | undefined>(undefined)
  const [amount, setAmount] = useState<string | undefined>(undefined)
  const [cakeUsdt, setCakeUsdt] = useState(0)

  const { data: stakeData } = useQuery(stakeByPoolAndWalletQuery, {
    variables: {
      pool: route?.params?.pool,
      walletId: route?.params?.walletId,
    },
    skip: !route?.params?.pool || !route?.params?.walletId,
  })
  const stake = stakeData?.stakeByPoolAndWallet

  const [unstake] = useMutation(unstakeMutation)
  const { viewer } = useApp()
  const { withdraw } = useWalletConnect()

  useEffect(() => {
    // TODO: cache somewhere
    TokensService.getTokenInfo(Coin.CAKE).then((result) => {
      setCakeUsdt(Number(result?.price ?? 0))
    })
  }, [])

  useEffect(() => {
    if (!stake?.wallet?.address) return
    getCAKEInfo(stake?.wallet?.address ?? DEMO_WALLET_ADDRESS).then(setInfo)
  }, [stake])

  useEffect(() => {
    NotificationManager.onNotification(NotificationKind.UnstakeCompleted, (kind) => {
      setLoading(false)

      if (amount && kind === NotificationKind.UnstakeCompleted) {
        showSuccess({
          title: 'Success',
          message: 'Unstake complete',
        })
        onFinish?.()
        return
      }

      showError({
        title: t('common.toastMessage.error.title'),
        message: 'Something went wrong',
      })
    })

    return () => {
      NotificationManager.offNotification(NotificationKind.UnstakeCompleted)
    }
  }, [amount, onFinish])

  const handleAmountPercentageChange = useCallback(
    (percentage) => {
      const currentBalance = info?.currentBalance
      if (!currentBalance || !percentage) return

      setAmount(
        numeral(Number(info.currentBalance) * Math.min(0.9999999, percentage)).format('0.0000[00]'),
      )
    },
    [info],
  )

  const handleAction = useCallback(async () => {
    const walletId = Utils.User.getWallet(viewer, Coin.CAKE)?.id
    if (!amount || !walletId) return

    try {
      setLoading(true)

      const transactionId = await withdraw(amount)
      Sentry.captureMessage(JSON.stringify({ event: 'withdraw', transactionId }))
      const result = await unstake({
        variables: {
          walletId,
          pool: StakingPool.AutoCAKE,
          txId: transactionId,
        },
      })

      const resultStake = result?.data?.unstake
      if (resultStake && resultStake.updatedAt !== stake?.updatedAt) {
        showSuccess({
          title: 'Success',
          message: 'Unstake complete',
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
        message: error.message,
      })
    }
  }, [amount, stake, unstake, viewer, withdraw, onFinish])

  const actionButtonDisabled =
    !Number(amount) || Number(amount) > (Number(info?.currentBalance) ?? 0)

  return (
    <Pressable onPress={Keyboard.dismiss}>
      <Column px={5} py={6} fullHeight justifyBetween>
        <Column>
          <Column>
            <Text fontSize={2} semiBold>
              Amount
            </Text>
            <CurrencyInput
              disabled={false}
              exchangeRate={cakeUsdt}
              mt={6}
              title="CAKE"
              value={amount}
              onChange={setAmount}
            />
            <Text fontSize={0} mb={6} mt={5}>
              Balance: {Utils.Currency.format(info?.currentBalance, 'long')}
            </Text>
            <CurrencyAmountInput onChange={handleAmountPercentageChange} />
          </Column>

          <Column mt={6} alignStart>
            {(info?.withdrawUnlockAt?.diff(DateTime.local()) ?? 0) > 0 && (
              <>
                <LinkItem
                  text={`${numeral(info?.withdrawFee).format('0.[00]')}% unstaking fee until`}
                />
                <LinkItem
                  text={`${info?.withdrawUnlockAt
                    ?.diff(DateTime.local())
                    .toFormat(`dd'd':hh'h':mm'm'`)}`}
                />
              </>
            )}
            <LinkItem text={`Performance Fee ${numeral(info?.performanceFee).format('0.[00]')}%`} />
          </Column>
        </Column>

        <Column>
          <Button
            disabled={actionButtonDisabled}
            loading={loading}
            title="- UNSTAKE"
            onPress={handleAction}
          />
        </Column>
      </Column>
    </Pressable>
  )
}

export default DeFiStakeWithdrawScreen
