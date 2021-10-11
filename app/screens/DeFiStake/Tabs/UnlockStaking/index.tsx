import React, { useCallback, useEffect, useState } from 'react'
import { useMutation } from '@apollo/client'

import startStakingMutation from 'graphql/mutations/startStaking.graphql'
import unlockStakingMutation from 'graphql/mutations/unlockStaking.graphql'

import { StakingPool } from 'constants/enums'
import { COIN } from 'constants/wallet'

import { useApp } from 'services/app'
import t from 'services/i18n'
import { showError } from 'services/toast'
import { useWalletConnect } from 'services/walletconnect'
import { getCAKEBalance } from 'services/web3/contracts'

import Utils from 'utils'

import { UnlockStakeModal } from 'screens/DeFiStake/Modals'

import { CurrencyInput } from 'components/blocks'
import { Button, Column, Pill, Row, Slider, Text } from 'components/ui'

type Props = {
  onFinish?: (amount: string) => void
}

function UnlockStakingTab({ onFinish }: Props) {
  const [amount, setAmount] = useState<string | undefined>(undefined)
  const [balance, setBalance] = useState('0')
  const [unlockStakeModalVisible, setUnlockStakeModalVisible] = useState(false)
  const [stakingUnlocked, setStakingUnlocked] = useState(false)

  const { viewer } = useApp()
  const [startStaking] = useMutation(startStakingMutation)
  const [unlockStaking] = useMutation(unlockStakingMutation)
  const { collectFee } = useWalletConnect()

  useEffect(() => {
    getCAKEBalance().then(setBalance)
  }, [])

  const handleUnlockStaking = useCallback(async () => {
    setUnlockStakeModalVisible(false)

    const amountNumber = Number(amount)
    if (!amount || !amountNumber) {
      return
    }

    try {
      const transactionId = await collectFee(amount)
      const walletId = Utils.User.getWallet(viewer, COIN.cake)?.id
      const startResult = await startStaking({
        variables: {
          walletId,
          pool: StakingPool.AutoCAKE,
          amount: amountNumber,
        },
      })
      console.log({ startResult })

      const unlockResult = await unlockStaking({
        variables: {
          walletId,
          pool: StakingPool.AutoCAKE,
          txId: transactionId,
        },
      })
      console.log({ unlockResult })
      setStakingUnlocked(true)
    } catch (error) {
      showError({
        title: t('common.toastMessage.error.title'),
        message: Utils.Error.formatMessage(error.message),
      })
    }
  }, [amount, collectFee, startStaking, unlockStaking, viewer])

  const handleAction = useCallback(async () => {
    if (!stakingUnlocked) {
      setUnlockStakeModalVisible(true)
      return
    }
    if (!amount) return

    onFinish?.(amount)
  }, [amount, stakingUnlocked, onFinish])

  return (
    <Column fullHeight justifyBetween>
      <Column px={5}>
        <Text fontSize={2} semiBold>
          Amount
        </Text>
        <CurrencyInput disabled={false} mt={6} title="CAKE" value={amount} onChange={setAmount} />
        <Text fontSize={0} mb={6} mt={5}>
          Balance: {balance}
        </Text>
        <Slider />
        <Row mt={7} justifyBetween>
          <Pill title="25%" />
          <Pill title="50%" />
          <Pill title="75%" />
          <Pill title="Use Max" />
        </Row>
      </Column>
      <Column px={5}>
        <Button
          disabled={!Number(amount)}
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
    </Column>
  )
}

export default UnlockStakingTab
