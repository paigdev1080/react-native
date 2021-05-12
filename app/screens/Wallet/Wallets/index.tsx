import React, { useCallback } from 'react'
import { Alert } from 'react-native'
import { useQuery } from '@apollo/client'

import isEmpty from 'lodash/isEmpty'

import walletsQuery from 'graphql/queries/wallets.graphql'

import t from 'services/i18n'
import { showError } from 'services/toast'
import Wallet from 'services/wallet'
import importWallets from 'services/wallet/import'

import Utils from 'utils'

import { WalletList } from 'components/blocks'
import { Button, Column } from 'components/ui'

type Props = {
  onWalletSelect?: (wallet: App.Wallet) => void
}

function WalletScreenHeaderWallets({ onWalletSelect }: Props) {
  const { data: walletsData, loading } = useQuery(walletsQuery, {
    fetchPolicy: 'cache-and-network',
  })

  const handleImport = useCallback(async () => {
    try {
      if (!(await Wallet.installed())) {
        Alert.alert('Info', 'Trust Wallet is not installed') // TODO: localize
        return
      }
    } catch (e) {
      //
    }

    try {
      await importWallets()
    } catch (error) {
      showError({
        title: t('common.toastMessage.error.title'),
        message: Utils.Error.formatMessage(error.message),
      })
    }
  }, [])

  if (loading) {
    return null
  }

  return (
    <Column p={5} stretch>
      {isEmpty(walletsData?.wallets) ? (
        <Button mt={5} title="Import" onPress={handleImport} />
      ) : (
        <WalletList wallets={walletsData?.wallets} onSelect={onWalletSelect} />
      )}
    </Column>
  )
}

WalletScreenHeaderWallets.defaultProps = {
  onWalletSelect: undefined,
}

export default WalletScreenHeaderWallets
