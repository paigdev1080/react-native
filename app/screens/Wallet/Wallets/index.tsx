import React, { useCallback, useMemo, useRef, useState } from 'react'
import { useMutation, useQuery } from '@apollo/client'

import tail from 'lodash/tail'

import { trashIcon } from 'assets/images'

import removeWalletsMutation from 'graphql/mutations/removeWallets.graphql'
import walletsQuery from 'graphql/queries/wallets.graphql'

import { COIN_NAME } from 'constants/wallet'

import t from 'services/i18n'
import { showError } from 'services/toast'

import Utils from 'utils'

import { WalletList } from 'components/blocks'
import { ActionSheet, Column } from 'components/ui'

type Props = {
  onAdd?: () => void
  onSelect?: (wallet: App.Wallet) => void
}

function WalletScreenWallets({ onAdd, onSelect }: Props) {
  const actionSheetRef = useRef<any>(null)
  const [refreshing, setRefreshing] = useState(false)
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
    } catch (error) {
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
    actionSheetRef.current?.show()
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
        arrowHidden: true,
        label: 'Delete',
        iconGlyph: trashIcon,
        iconProps: { width: 17, height: 18 },
        style: 'destructive',
        onPress: removeWallet,
      },
    ],
    [removeWallet],
  )

  return (
    <Column p={5} stretch>
      <WalletList
        refreshing={refreshing}
        wallets={data?.wallets}
        refreshEnabled
        walletAddingEnabled
        onAdd={onAdd}
        onOptions={handleWalletOptions}
        onRefresh={handleRefetch}
        onSelect={onSelect}
      />
      <ActionSheet options={options} ref={actionSheetRef} title={actionSheetTitle} />
    </Column>
  )
}

WalletScreenWallets.defaultProps = {
  onAdd: undefined,
  onSelect: undefined,
}

export default WalletScreenWallets
