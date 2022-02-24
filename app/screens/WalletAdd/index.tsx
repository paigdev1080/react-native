import React, { useCallback, useMemo, useRef, useState } from 'react'
import { useMutation } from '@apollo/client'
import { StackScreenProps } from '@react-navigation/stack'
import WAValidator from 'multicoin-address-validator'

import trim from 'lodash/trim'

import addWalletsMutation from 'graphql/mutations/addWallets.graphql'
import walletsQuery from 'graphql/queries/wallets.graphql'

import { COIN, COIN_NAME } from 'constants/wallet'

import t from 'services/i18n'
import { showError } from 'services/toast'
import WalletDeepLinking from 'services/wallet/deepLinking'

import Utils from 'utils'

import { ActionSheet, Button, Column, CurrencyIcon, Text } from 'components/ui'

import CoinButton from './CoinButton'
import { AddressInput, Container } from './styles'
import TrustwalletLink from './TrustwalletLink'

type Props = StackScreenProps<Record<string, any | undefined>, string> & {
  onFinish?: (wallet: Api.Wallet) => void
}

const CURRENCY_ICON_SIZE = 20

function WalletAddScreen({ onFinish }: Props) {
  const actionSheetRef = useRef<any>(null)
  const addressInputRef = useRef<any>(null)
  const [loading, setLoading] = useState(false)
  const [coin, setCoin] = useState<App.Coin | undefined>(undefined)
  const [address, setAddress] = useState<string | undefined>(undefined)

  const [addWallets] = useMutation(addWalletsMutation, {
    refetchQueries: [{ query: walletsQuery }],
  })

  const coinOptions = useMemo(
    () => [
      {
        arrowHidden: true,
        label: COIN_NAME[COIN.bitcoin],
        renderIcon: () => <CurrencyIcon coin={COIN.bitcoin} mr={3} size={CURRENCY_ICON_SIZE} />,
        onPress: () => {
          setCoin(COIN.bitcoin)
        },
      },
      {
        arrowHidden: true,
        label: COIN_NAME[COIN.ethereum],
        renderIcon: () => <CurrencyIcon coin={COIN.ethereum} mr={3} size={CURRENCY_ICON_SIZE} />,
        onPress: () => {
          setCoin(COIN.ethereum)
        },
      },
      {
        arrowHidden: true,
        label: COIN_NAME[COIN.tron],
        renderIcon: () => <CurrencyIcon coin={COIN.tron} mr={3} size={CURRENCY_ICON_SIZE} />,
        onPress: () => {
          setCoin(COIN.tron)
        },
      },
    ],
    [],
  )

  const handleCoinButtonPress = useCallback(() => {
    actionSheetRef.current?.show?.()
  }, [])

  const handleAddressChange = useCallback((value) => {
    setAddress(trim(value))
  }, [])

  const handleTrustwalletLinkPress = useCallback(async () => {
    if (!coin) return

    await WalletDeepLinking.openCoin(coin)
  }, [coin])

  const handleActionPress = useCallback(async () => {
    if (!address || !coin) return

    try {
      setLoading(true)
      const validationResult = await WAValidator.validate(address, coin)

      if (!validationResult) {
        setLoading(false)
        showError({
          title: t('common.toastMessage.error.title'),
          message: "Wallet doesn't exist",
        })
        return
      }

      const result = await addWallets({
        variables: {
          wallets: [{ address, coin }],
        },
      })
      const wallet = result?.data?.addWallets?.[0]
      if (!wallet) return // TODO: throw error

      onFinish?.(wallet)
    } catch (error: any) {
      setLoading(false)
      showError({
        title: t('common.toastMessage.error.title'),
        message: Utils.Error.formatMessage(error.message),
      })
    }
  }, [address, addWallets, coin, onFinish])

  const actionDisabled = !coin || !address

  return (
    <Container
      onPress={() => {
        addressInputRef.current?.blur?.()
      }}
    >
      <Column stretch>
        <Text>Select Coin</Text>
        <CoinButton coin={coin} mt={3} onPress={handleCoinButtonPress} />
        <Text mt={5}>Enter Address</Text>
        <AddressInput
          mt={3}
          placeholder="Wallet Address"
          ref={addressInputRef}
          value={address}
          onChangeText={handleAddressChange}
        />
        {!!coin && <TrustwalletLink mt={4} onPress={handleTrustwalletLinkPress} />}
      </Column>
      <Button disabled={actionDisabled} loading={loading} title="ADD" onPress={handleActionPress} />
      <ActionSheet options={coinOptions} ref={actionSheetRef} title="Select Coin" />
    </Container>
  )
}

export default WalletAddScreen
