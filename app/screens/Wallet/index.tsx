import React, { useCallback, useMemo, useState } from 'react'
import { Alert, StatusBar } from 'react-native'
import BottomSheet from '@gorhom/bottom-sheet'
import { StackScreenProps } from '@react-navigation/stack'
import { pick } from '@styled-system/props'
import { useWalletConnect } from '@walletconnect/react-native-dapp'
import { MarginProps } from 'styled-system'

import { SectionControl } from 'components/blocks'
import { Column, ScreenGradientBackground, ScreenShadowContainer } from 'components/ui'

import Header from './Header'
import Requests from './Requests'
import { HEADER_HEIGHT, SheetContainer } from './styles'
import Transactions from './Transactions'
import Wallets from './Wallets'

type Props = StackScreenProps<Record<string, any | undefined>, string> &
  MarginProps & {
    onRequest?: () => void
    onRequestAccept?: (request: Api.Request) => void
    onSend?: () => void
    onTransactionSelect?: (transaction: Api.Transaction) => void
    onWalletAdd?: () => void
    onWalletSelect?: (wallet: App.Wallet) => void
  }

enum Section {
  wallet = 1,
  transactions,
  requests,
}

function WalletScreen({
  onRequest,
  onRequestAccept,
  onSend,
  onTransactionSelect,
  onWalletAdd,
  onWalletSelect,
  ...rest
}: Props) {
  const [containerHeight, setContainerHeight] = useState(0)
  const [headerOpacity, setHeaderOpacity] = useState(1)
  const [currentSection, setCurrentSection] = useState<Section>(Section.wallet)

  const connector = useWalletConnect()

  // TODO: localize
  const sections = useMemo(
    () => [
      { value: Section.wallet, label: 'Wallet' },
      // {
      //   value: Section.transactions,
      //   label: 'Transactions',
      // },
      { value: Section.requests, label: 'Requests' },
    ],
    [],
  )

  const sheetSnapPoints = useMemo(() => [containerHeight - HEADER_HEIGHT, containerHeight], [
    containerHeight,
  ])

  const handleContainerLayout = useCallback(({ nativeEvent }) => {
    setContainerHeight(nativeEvent.layout?.height)
  }, [])

  const handleHeaderAction = useCallback(
    (action) => {
      switch (action) {
        case Header.Action.Request:
          onRequest?.()
          break
        case Header.Action.Send:
          onSend?.()
          break
        default:
          break
      }
    },
    [onRequest, onSend],
  )

  const testWalletconnect = useCallback(async () => {
    try {
      // if (connector.connected) await connector.killSession()
      // await connector.createSession()
      if (connector.connected) {
        console.log('already connected')
        connector.killSession()
        return
      }
      const result = await connector.connect({ chainId: 56 })
      console.log('connect result', result, 'rpc', connector.rpcUrl)

      // const request = connector._formatRequest({
      //   method: 'get_accounts',
      // })
      // console.log({ request })
      //
      // const requestResult = await connector.sendCustomRequest(request)
      // Alert.alert('Accounts', JSON.stringify(requestResult))

      // await connector.killSession()
    } catch (e) {
      console.log({ e })
    }
  }, [connector])

  return (
    <Column stretch>
      <StatusBar barStyle="light-content" />
      <ScreenGradientBackground />

      <Column {...pick(rest)} stretch onLayout={handleContainerLayout}>
        <Header height={HEADER_HEIGHT} opacity={headerOpacity} onAction={handleHeaderAction} />

        <BottomSheet
          backgroundComponent={() => null}
          enableContentPanningGesture={false}
          handleComponent={() => (
            <Column px={6}>
              <SectionControl
                items={sections}
                selectedValue={currentSection}
                light
                onChange={(value) => setCurrentSection(value as Section)}
              />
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
            {currentSection === Section.wallet && (
              <Wallets onAdd={testWalletconnect} onSelect={onWalletSelect} />
            )}
            {currentSection === Section.transactions && (
              <Transactions onSelect={onTransactionSelect} />
            )}
            {currentSection === Section.requests && <Requests onAccept={onRequestAccept} />}
          </SheetContainer>
        </BottomSheet>

        <ScreenShadowContainer hideTop />
      </Column>
    </Column>
  )
}

WalletScreen.defaultProps = {
  onRequest: undefined,
  onRequestAccept: undefined,
  onSend: undefined,
  onTransactionSelect: undefined,
  onWalletAdd: undefined,
  onWalletSelect: undefined,
}

export default WalletScreen
