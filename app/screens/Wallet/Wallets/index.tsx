import React, { useCallback, useMemo, useState } from 'react'
import { useMutation, useQuery } from '@apollo/client'

import removeWalletsMutation from 'graphql/mutations/removeWallets.graphql'
import walletsQuery from 'graphql/queries/wallets.graphql'

import { COIN_NAME } from 'constants/wallet'

import t from 'services/i18n'
import { showError } from 'services/toast'

import Utils from 'utils'

import { WalletList } from 'components/blocks'
import { ActionSheet } from 'components/new/ui'
import { Column } from 'components/ui'

enum Option {
  WalletDelete = 1,
}

type Props = {
  onSelect?: (wallet: App.Wallet) => void
}

function WalletScreenWallets({ onSelect }: Props) {
  const [refreshing, setRefreshing] = useState(false)
  const [actionSheetVisible, setActionSheetVisible] = useState(false)
  const [optionsWallet, setOptionsWallet] = useState<App.Wallet | undefined>(undefined)

  const { data, refetch } = useQuery(walletsQuery, {
    fetchPolicy: 'cache-and-network',
  })
  const [removeWallets] = useMutation(removeWalletsMutation, {
    refetchQueries: [{ query: walletsQuery }],
  })

  const removeWallet = useCallback(async () => {
    if (!optionsWallet) return

    try {
      await removeWallets({ variables: { walletIds: [optionsWallet.id] } })
    } catch (error: any) {
      showError({
        title: t('common.toastMessage.error.title'),
        message: Utils.Error.formatMessage(error.message),
      })
    } finally {
      setOptionsWallet(undefined)
    }
  }, [optionsWallet, removeWallets])

  const handleWalletOptions = useCallback((wallet) => {
    setOptionsWallet(wallet)
    setActionSheetVisible(true)
  }, [])

  const handleRefetch = useCallback(async () => {
    setRefreshing(true)
    await refetch()
    setRefreshing(false)
  }, [refetch])

  const actionSheetTitle = optionsWallet
    ? `${COIN_NAME[optionsWallet.coin]} (…${optionsWallet.address.slice(-12)})`
    : ''
  const options = useMemo(
    () => [
      {
        id: Option.WalletDelete,
        title: 'Delete',
      },
    ],
    [],
  )

  const handleActionSheetClose = useCallback(
    (optionId) => {
      setActionSheetVisible(false)
      switch (optionId) {
        case Option.WalletDelete:
          removeWallet().then()
          break
        default:
          break
      }
    },
    [removeWallet],
  )

  return (
    <Column pt={3} stretch>
      <WalletList
        refreshing={refreshing}
        wallets={data?.wallets}
        refreshEnabled
        onOptions={handleWalletOptions}
        onRefresh={handleRefetch}
        onSelect={onSelect}
      />
      <ActionSheet
        options={options}
        title={actionSheetTitle}
        visible={actionSheetVisible}
        onClose={handleActionSheetClose}
      />
    </Column>
  )
}

WalletScreenWallets.defaultProps = {
  onSelect: undefined,
}

export default WalletScreenWallets
