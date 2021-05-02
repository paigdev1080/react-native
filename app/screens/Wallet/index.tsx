import React, { useCallback, /* useEffect, */ useMemo, useState } from 'react'
import { StatusBar } from 'react-native'
import BottomSheet from '@gorhom/bottom-sheet'
import { StackScreenProps } from '@react-navigation/stack'
import { pick } from '@styled-system/props'
// import axios from 'axios'
import { MarginProps } from 'styled-system'

import { SectionControl } from 'components/blocks'
import { Column, ScreenGradientBackground, ScreenShadowContainer } from 'components/ui'

import Header from './Header'
import { HEADER_HEIGHT, SheetContainer } from './styles'
import Wallets from './Wallets'

type Props = StackScreenProps<Record<string, any | undefined>, string> &
  MarginProps & {
    onSend?: () => void
  }

enum Sections {
  wallet = 'wallet',
  transactions = 'transactions',
}

function WalletScreen({ onSend, ...rest }: Props) {
  const [containerHeight, setContainerHeight] = useState(0)
  const [headerOpacity, setHeaderOpacity] = useState(1)

  // TODO: localize
  const sections = useMemo(
    () => [
      { value: Sections.wallet, label: 'Wallet' },
      {
        value: Sections.transactions,
        label: 'Transactions',
      },
    ],
    [],
  )

  // useEffect(() => {
  //   async function load() {
  //     const tronResponse = await axios.get(
  //       'https://api.trongrid.io/v1/accounts/TQ5wUn9teSUZuLUYV3TFdCAPDQE93m4jpF',
  //     )
  //     console.log('tron balance', tronResponse.data.data[0].balance / 10 ** 6)
  //
  //     const btcResponse = await axios.get(
  //       'https://api.blockcypher.com/v1/btc/main/addrs/14Dk62YdWrXgDqu4Rj9poKUZ1raXuWaWip',
  //     )
  //     console.log('btc balance', btcResponse.data.final_balance / 10 ** 8)
  //
  //     const ethResponse = await axios.get(
  //       'https://api.blockcypher.com/v1/eth/main/addrs/0x83fE2a2fD8b9F0Fe25194EB894151Ad590B62089',
  //     )
  //     console.log('eth balance', ethResponse.data.final_balance / 10 ** 18)
  //   }
  //
  //   load()
  // }, [])

  const sheetSnapPoints = useMemo(() => [containerHeight - HEADER_HEIGHT, containerHeight], [
    containerHeight,
  ])

  const handleContainerLayout = useCallback(({ nativeEvent }) => {
    setContainerHeight(nativeEvent.layout?.height)
  }, [])

  const handleHeaderAction = useCallback(
    (action) => {
      switch (action) {
        case Header.Action.Send:
          onSend?.()
          break
        default:
          break
      }
    },
    [onSend],
  )

  return (
    <Column stretch>
      <StatusBar barStyle="light-content" />
      <ScreenGradientBackground />

      <Column {...pick(rest)} stretch onLayout={handleContainerLayout}>
        <Header height={HEADER_HEIGHT} opacity={headerOpacity} onAction={handleHeaderAction} />

        <BottomSheet
          backgroundComponent={() => null}
          handleComponent={() => (
            <Column px={8}>
              <SectionControl items={sections} light />
            </Column>
          )}
          overDragResistanceFactor={10}
          snapPoints={sheetSnapPoints}
          onChange={(index) => {
            // TODO: find a way to animate opacity
            setHeaderOpacity(1 - index)
          }}
        >
          <SheetContainer>
            <Wallets />
          </SheetContainer>
        </BottomSheet>

        <ScreenShadowContainer hideTop />
      </Column>
    </Column>
  )
}

WalletScreen.defaultProps = {
  onSend: undefined,
}

export default WalletScreen
