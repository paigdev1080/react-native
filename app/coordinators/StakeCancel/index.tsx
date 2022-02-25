import React, { useCallback, useEffect, useRef, useState } from 'react'
import { useMutation } from '@apollo/client'

import cancelStakingMutation from 'graphql/mutations/cancelStaking.graphql'
import stakeByPoolAndWalletQuery from 'graphql/queries/stakeByPoolAndWallet.graphql'

import { StakingPool } from 'constants/enums'

import EventBus from 'services/eventBus'
import t from 'services/i18n'
import Shared from 'services/shared'
import { showError } from 'services/toast'

import Utils from 'utils'

import Modal from './Modal'

enum Action {
  Start = 'stakeCancelCoordinator/start',
}

interface StakeParams {
  walletId: string
  pool: StakingPool
}

interface StartOptions extends StakeParams {
  onFinish?: () => void
}

let INSTANCES_COUNT = 0

function StakeCancelCoordinator() {
  const finishCallbackRef = useRef<StartOptions['onFinish']>(undefined)
  const [modalVisible, setModalVisible] = useState(false)
  const [stakeParams, setStakeParams] = useState<StakeParams | undefined>(undefined)

  const [cancelStaking] = useMutation(cancelStakingMutation)

  const clean = useCallback(() => {
    finishCallbackRef.current = undefined
    setModalVisible(false)
    setStakeParams(undefined)
  }, [])

  const start = useCallback((options: StartOptions) => {
    finishCallbackRef.current = options.onFinish
    setStakeParams({
      walletId: options.walletId,
      pool: options.pool,
    })
    setModalVisible(true)
  }, [])

  const cancel = useCallback(async () => {
    if (!stakeParams) return

    try {
      await cancelStaking({
        variables: {
          walletId: stakeParams.walletId,
          pool: stakeParams.pool,
        },
      })
      // TODO: implement local updater
      await Shared.getClient()?.query({
        query: stakeByPoolAndWalletQuery,
        variables: {
          walletId: stakeParams.walletId,
          pool: stakeParams.pool,
        },
        fetchPolicy: 'network-only',
      })
      // --
    } catch (error: any) {
      showError({
        title: t('common.toastMessage.error.title'),
        message: Utils.Error.formatMessage(error.message),
      })
    } finally {
      clean()
    }
  }, [cancelStaking, clean, stakeParams])

  useEffect(() => {
    if (INSTANCES_COUNT > 0) {
      throw new Error('Only one instance of StakeCancelCoordinator may be mounted')
    }

    INSTANCES_COUNT += 1

    return () => {
      INSTANCES_COUNT -= 1
    }
  }, [])

  useEffect(() => {
    EventBus.on(Action.Start, start)

    return () => {
      EventBus.off(Action.Start)
    }
  }, [start])

  return <Modal visible={modalVisible} onAction={cancel} onClose={clean} />
}

StakeCancelCoordinator.start = (options: StartOptions) => EventBus.trigger(Action.Start, options)

export default StakeCancelCoordinator
