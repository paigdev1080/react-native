import React, { forwardRef, useCallback, useEffect, useImperativeHandle, useState } from 'react'
import { Alert, Keyboard } from 'react-native'
import { useQuery } from '@apollo/client'
import { StackScreenProps } from '@react-navigation/stack'

import isEmpty from 'lodash/isEmpty'
import toNumber from 'lodash/toNumber'

import walletsQuery from 'graphql/queries/wallets.graphql'

import { COIN_SYMBOLS } from 'constants/values'
import { COIN } from 'constants/wallet'

import t from 'services/i18n'
import { showError } from 'services/toast'
import WalletService from 'services/wallet'
import importWallets from 'services/wallet/import'

import Utils from 'utils'

import { Button, Column, Row, Text } from 'components/ui'

import ChooseContactButton from './ChooseContactButton'
import { AmountField } from './Fields'
import { Content } from './styles'
import { useRouteParams } from './utils'
import Wallet from './Wallet'

type FinishResult = {
  amount: string
  contact: Api.Contact
  wallet: Api.Wallet
  requestId?: string
  channelId?: string
}

type Ref = {
  setContact: (contact: Api.Contact) => void
  setLoading: (loading: boolean) => void
  setWallet: (wallet: Api.Wallet) => void
}

type Props = StackScreenProps<Record<string, any | undefined>, string> & {
  actionButtonTitle?: string
  onContactSelect?: (coin?: App.Coin) => void
  onFinish?: (result: FinishResult) => void
  onWalletSelect?: () => void
}

// TODO: localize
const TransactionSetupScreen = forwardRef<Ref, Props>(
  ({ actionButtonTitle, route, onContactSelect, onFinish, onWalletSelect }: Props, ref) => {
    const [loading, setLoading] = useState(false)
    const [currentContact, setCurrentContact] = useState<Api.Contact | undefined>(undefined)
    const [currentWallet, setCurrentWallet] = useState<Api.Wallet | undefined>(undefined)
    const [currentAmount, setCurrentAmount] = useState<string | undefined>(undefined)

    const canSend = currentContact && toNumber(currentAmount) > 0
    const editingDisabled = loading || route?.params?.requestId

    const requestData = useRouteParams(route?.params)
    const { data: walletsData, loading: walletsLoading } = useQuery(walletsQuery, {
      fetchPolicy: 'cache-and-network',
    })

    useEffect(() => {
      if (!requestData) return

      setCurrentContact(requestData.contact)
      if (requestData.wallet) {
        setCurrentWallet(requestData.wallet)
      }
      setCurrentAmount(requestData.amount)
    }, [requestData])

    useEffect(() => {
      // NOTE: race hotfix
      setCurrentWallet((prev) => prev || walletsData?.wallets?.[0])
    }, [walletsData])

    useImperativeHandle(
      ref,
      () => ({
        setContact: setCurrentContact,
        setLoading,
        setWallet: setCurrentWallet,
      }),
      [],
    )

    const handleContactSelect = useCallback(() => {
      onContactSelect?.(currentWallet?.coin)
    }, [currentWallet, onContactSelect])

    const handleSend = useCallback(async () => {
      if (!currentAmount || !currentContact || !currentWallet) return

      onFinish?.({
        amount: currentAmount,
        contact: currentContact,
        wallet: currentWallet,
        requestId: route?.params?.requestId,
        channelId: route?.params?.channelId,
      })
    }, [currentAmount, currentContact, currentWallet, route, onFinish])

    const handleImport = useCallback(async () => {
      try {
        if (!(await WalletService.installed())) {
          Alert.alert('Info', 'Trust Wallet is not installed') // TODO: localize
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

    if (walletsLoading) {
      return null
    }

    if (isEmpty(walletsData?.wallets)) {
      return (
        <Column p={5} alignCenter stretch>
          <Text color="textDescription">You don&apos;t have wallets yet</Text>
          <Row>
            <Button mt={5} title="Import" onPress={handleImport} />
          </Row>
        </Column>
      )
    }

    return (
      <Column stretch>
        <Row backgroundColor="screen.transactionSetup.contactButtonBackground" p={5}>
          <Wallet disabled={editingDisabled} wallet={currentWallet} onPress={onWalletSelect} />
        </Row>
        <Content pb={5} pt={6} px={5} onPress={Keyboard.dismiss}>
          <>
            <Column>
              <ChooseContactButton
                coin={currentWallet?.coin}
                contact={currentContact}
                disabled={editingDisabled}
                title="Choose Contact"
                onPress={handleContactSelect}
              />
              <AmountField
                disabled={editingDisabled}
                mt={6}
                placeholder="Amount"
                symbol={COIN_SYMBOLS[currentWallet?.coin || COIN.bitcoin]}
                value={currentAmount}
                onChange={setCurrentAmount}
              />
              {/* <DescriptionField mt={6} placeholder="Description (optional)" /> */}
            </Column>
            <Button
              disabled={!canSend}
              loading={loading}
              title={actionButtonTitle}
              onPress={handleSend}
            />
          </>
        </Content>
      </Column>
    )
  },
)

TransactionSetupScreen.defaultProps = {
  actionButtonTitle: undefined,
  onContactSelect: undefined,
  onWalletSelect: undefined,
  onFinish: undefined,
}

export default TransactionSetupScreen
