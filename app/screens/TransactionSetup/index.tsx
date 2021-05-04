import React, { forwardRef, useCallback, useEffect, useImperativeHandle, useState } from 'react'
import { Keyboard } from 'react-native'
import { useQuery } from '@apollo/client'
import { StackScreenProps } from '@react-navigation/stack'

import find from 'lodash/find'
import toNumber from 'lodash/toNumber'

import requestQuery from 'graphql/queries/request.graphql'
import walletsQuery from 'graphql/queries/wallets.graphql'

import { COIN } from 'constants/wallet'

import { Button, Column, Row } from 'components/ui'

import ChooseContactButton from './ChooseContactButton'
import { AmountField } from './Fields'
import { Content } from './styles'
import { useRequestData } from './utils'
import Wallet from './Wallet'

const AMOUNT_SYMBOLS = {
  [COIN.bitcoin]: 'BTC',
  [COIN.ethereum]: 'ETH',
  [COIN.tron]: 'TRX',
}

type FinishResult = {
  amount: string
  contact: Api.Contact
  wallet: Api.Wallet
  requestId?: string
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

    const requestData = useRequestData(route?.params?.requestId)
    const { data: walletsData, loading: walletsLoading } = useQuery(walletsQuery, {
      fetchPolicy: 'cache-and-network',
    })

    useEffect(() => {
      if (!requestData) return

      setCurrentContact(requestData.contact)
      setCurrentWallet(requestData.wallet)
      setCurrentAmount(requestData.amount)
    }, [requestData])

    useEffect(() => {
      if (!currentWallet) {
        setCurrentWallet(walletsData?.wallets?.[0])
      }
    }, [currentWallet, walletsData])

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
      })
    }, [currentAmount, currentContact, currentWallet, route, onFinish])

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
