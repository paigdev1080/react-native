import React, { forwardRef, useCallback, useEffect, useImperativeHandle, useState } from 'react'
import { Alert, Keyboard } from 'react-native'
import { useMutation, useQuery } from '@apollo/client'
import { StackScreenProps } from '@react-navigation/stack'

import find from 'lodash/find'
import toNumber from 'lodash/toNumber'

import createTransactionMutation from 'graphql/mutations/createTransaction.graphql'
import walletsQuery from 'graphql/queries/wallets.graphql'

import { COIN, TW_COIN } from 'constants/wallet'

import t from 'services/i18n'
import { showError } from 'services/toast'
import WalletService from 'services/wallet'
import { useWalletBalance } from 'services/wallet/balance'

import Utils from 'utils'

import { Button, Column, Row } from 'components/ui'

import ChooseContactButton from './ChooseContactButton'
import { AmountField } from './Fields'
import { Content } from './styles'
import Wallet from './Wallet'

const AMOUNT_SYMBOLS = {
  [COIN.bitcoin]: 'BTC',
  [COIN.ethereum]: 'ETH',
  [COIN.tron]: 'TRX',
}

const COIN_IDS = {
  [COIN.bitcoin]: TW_COIN.bitcoin,
  [COIN.ethereum]: TW_COIN.ethereum,
  [COIN.tron]: TW_COIN.tron,
}

type Ref = {
  setContact: (contact: Api.Contact) => void
  setWallet: (wallet: Api.Wallet) => void
}

type Props = StackScreenProps<Record<string, any | undefined>, string> & {
  onContactSelect?: (coin?: Api.Coin) => void
  onFinish?: (transaction: any) => void
  onWalletSelect?: () => void
}

// TODO: localize
const SendCoinsScreen = forwardRef<Ref, Props>(
  ({ onContactSelect, onFinish, onWalletSelect }: Props, ref) => {
    const [loading, setLoading] = useState(false)
    const [currentContact, setCurrentContact] = useState<Api.Contact | undefined>(undefined)
    const [currentWallet, setCurrentWallet] = useState<Api.Wallet | undefined>(undefined)
    const [currentAmount, setCurrentAmount] = useState(undefined)

    const _ = useWalletBalance(currentWallet)

    const canSend = currentContact && toNumber(currentAmount) > 0

    const [createTransaction] = useMutation(createTransactionMutation)
    const { data, loading: walletsLoading } = useQuery(walletsQuery, {
      fetchPolicy: 'cache-and-network',
    })

    useEffect(() => {
      if (!currentWallet) {
        setCurrentWallet(data?.wallets?.[0])
      }
    }, [currentWallet, data])

    useImperativeHandle(
      ref,
      () => ({
        setContact: setCurrentContact,
        setWallet: setCurrentWallet,
      }),
      [],
    )

    const handleContactSelect = useCallback(() => {
      onContactSelect?.(currentWallet?.coin)
    }, [currentWallet, onContactSelect])

    const handleSend = useCallback(async () => {
      if (!currentAmount || !currentContact || !currentWallet) return

      try {
        if (!(await WalletService.installed())) {
          Alert.alert('Info', 'Trust Wallet is not installed')
          return
        }

        const address = find(
          currentContact.user?.wallets,
          (wallet) => wallet.coin === currentWallet.coin,
        )?.address

        const response = await WalletService.signTransaction(
          {
            toAddress: address,
            amount: toNumber(currentAmount),
            feeLimit: 0.0001,
          },
          COIN_IDS[currentWallet.coin],
          true,
        )

        const result = await createTransaction({
          variables: {
            toUserId: currentContact.user.id,
            coin: currentWallet.coin,
            amount: currentAmount,
            hash: response,
          },
        })

        onFinish?.(result?.data?.createTransaction)
      } catch (error) {
        showError({
          title: t('common.toastMessage.error.title'),
          message: Utils.Error.formatMessage(error.message),
        })
      }
    }, [createTransaction, currentAmount, currentContact, currentWallet, onFinish])

    if (walletsLoading) {
      return null
    }

    return (
      <Column stretch>
        <Row backgroundColor="genericPrimary" p={5}>
          <Wallet disabled={loading} wallet={currentWallet} onPress={onWalletSelect} />
        </Row>
        <Content pb={5} pt={6} px={5} onPress={Keyboard.dismiss}>
          <>
            <Column>
              <ChooseContactButton
                coin={currentWallet?.coin}
                contact={currentContact}
                disabled={loading}
                title="Choose Contact"
                onPress={handleContactSelect}
              />
              <AmountField
                disabled={loading}
                mt={6}
                placeholder="Amount"
                symbol={AMOUNT_SYMBOLS[currentWallet?.coin || COIN.bitcoin]}
                value={currentAmount}
                onChange={setCurrentAmount}
              />
              {/* <DescriptionField mt={6} placeholder="Description (optional)" /> */}
            </Column>
            <Button disabled={!canSend} loading={loading} title="SEND" onPress={handleSend} />
          </>
        </Content>
      </Column>
    )
  },
)

SendCoinsScreen.defaultProps = {
  onContactSelect: undefined,
  onWalletSelect: undefined,
  onFinish: undefined,
}

export default SendCoinsScreen
