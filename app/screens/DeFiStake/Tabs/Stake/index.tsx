import React, { useCallback, useEffect, useState } from 'react'
import { useMutation } from '@apollo/client'
import numeral from 'numeral'

import stakeMutation from 'graphql/mutations/stake.graphql'
import stakesQuery from 'graphql/queries/stakes.graphql'

import { StakingPool } from 'constants/enums'
import { COIN } from 'constants/wallet'

import { useApp } from 'services/app'
import t from 'services/i18n'
import { showError } from 'services/toast'
import { useWalletConnect } from 'services/walletconnect'
import { getCAKEBalance } from 'services/web3/contracts'

import Utils from 'utils'

import { Button, Column, Row, Text } from 'components/ui'

type Props = {
  amount?: string
  onFinish?: (result: any) => void // TODO: add stake typing
}

const CAKE_USDT = 18.737

function StakeTab({ amount, onFinish }: Props) {
  const [balance, setBalance] = useState('0')

  const [completeStake] = useMutation(stakeMutation, { refetchQueries: [{ query: stakesQuery }] })
  const { viewer } = useApp()
  const { stake } = useWalletConnect()

  useEffect(() => {
    getCAKEBalance().then(setBalance)
  }, [])

  const handleAction = useCallback(async () => {
    if (!amount) return

    try {
      const transactionId = await stake(amount)
      const walletId = Utils.User.getWallet(viewer, COIN.cake)?.id
      const stakeResult = await completeStake({
        variables: {
          walletId,
          pool: StakingPool.AutoCAKE,
          txId: transactionId,
        },
      })

      onFinish?.(stakeResult?.data?.stake)
    } catch (error) {
      showError({
        title: t('common.toastMessage.error.title'),
        message: Utils.Error.formatMessage(error.message),
      })
    }
  }, [amount, completeStake, stake, viewer, onFinish])

  return (
    <Column fullHeight justifyBetween>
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
              {numeral(balance).format('0.0000[0000]')} CAKE
            </Text>
            <Column pb={1} pt={2} />
            <Text color="textDustyGrey" fontSize={1}>
              = {numeral(Number(balance) * CAKE_USDT).format('0.00[00]')} USD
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
              {amount} CAKE
            </Text>
            <Column pb={1} pt={2} />
            <Text color="textDustyGrey" fontSize={1}>
              = {numeral(Number(amount) * CAKE_USDT).format('0.00[00]')} USD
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
              {numeral(Number(amount) + Number(balance)).format('0.0000[0000]')} CAKE
            </Text>
            <Column pb={1} pt={2} />
            <Text color="textDustyGrey" fontSize={1}>
              = {numeral((Number(amount) + Number(balance)) * CAKE_USDT).format('0.00[00]')} USD
            </Text>
          </Column>
        </Row>
      </Column>
      <Column px={5}>
        <Button title="CONFIRM STAKE" onPress={handleAction} />
      </Column>
    </Column>
  )
}

export default StakeTab
