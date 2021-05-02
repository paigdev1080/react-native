import React, { forwardRef, useEffect, useImperativeHandle, useState } from 'react'
import { useQuery } from '@apollo/client'
import { StackScreenProps } from '@react-navigation/stack'

import walletsQuery from 'graphql/queries/wallets.graphql'

import { Button, Column, Row, TextInput } from 'components/ui'

import ChooseContactButton from './ChooseContactButton'
import { AmountField, DescriptionField } from './Fields'
import Wallet from './Wallet'

type Ref = {
  setCurrentWallet: (wallet: App.Wallet) => void
}

type Props = StackScreenProps<Record<string, any | undefined>, string> & {
  onContactSelect?: () => void
  onWalletSelect?: () => void
}

// TODO: localize
const SendCoinsScreen = forwardRef<Ref, Props>(
  ({ onContactSelect, onWalletSelect }: Props, ref) => {
    const [currentWallet, setCurrentWallet] = useState<App.Wallet | null>(null)

    const { data, loading } = useQuery(walletsQuery, {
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
        setCurrentWallet,
      }),
      [],
    )

    if (loading) {
      return null
    }

    return (
      <Column stretch>
        <Row backgroundColor="genericPrimary" p={5}>
          <Wallet wallet={currentWallet} onPress={onWalletSelect} />
        </Row>
        <Column pb={5} pt={6} px={5} justifyBetween stretch>
          <Column>
            <ChooseContactButton title="Choose Contact" onPress={onContactSelect} />
            <AmountField mt={6} placeholder="Amount" symbol="ETH" />
            <DescriptionField mt={6} placeholder="Description (optional)" />
          </Column>
          <Button title="SEND" />
        </Column>
      </Column>
    )
  },
)

SendCoinsScreen.defaultProps = {
  onContactSelect: undefined,
  onWalletSelect: undefined,
}

export default SendCoinsScreen
