import React, { useCallback, useMemo, useRef, useState } from 'react'
import { StatusBar } from 'react-native'
import { StackScreenProps } from '@react-navigation/stack'
import { pick } from '@styled-system/props'
import { MarginProps } from 'styled-system'

import { plusIcon } from 'assets/images'
import ThreeDotsIcon from 'assets/images/threeDots.svg'

import t from 'services/i18n'
import { showError } from 'services/toast'
import { useWalletConnect } from 'services/walletconnect'

import { LightSectionControl } from 'components/blocks'
import { ActionSheet, Column, HeaderButton, Row } from 'components/ui'

import Header from './Header'
import Requests from './Requests'
import { SheetContainer } from './styles'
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
  const actionSheetRef = useRef<any>()
  const [currentSection, setCurrentSection] = useState<Section>(Section.wallet)

  const { connector, connect, createWalletsIfNeeded } = useWalletConnect()

  const sections = useMemo(
    () => [
      { value: Section.wallet, label: t('screen.wallet.sections.wallet') },
      { value: Section.requests, label: t('screen.wallet.sections.requests') },
    ],
    [],
  )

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

  const handleAddWallet = useCallback(() => {
    actionSheetRef.current?.show()
  }, [])

  const testWalletconnect = useCallback(async () => {
    try {
      if (connector.connected) {
        onWalletAdd?.()
        return
      }

      const accounts = await connect()
      await createWalletsIfNeeded(accounts)
    } catch (error: any) {
      showError({
        title: t('common.toastMessage.error.title'),
        message: error.message,
      })
    }
  }, [connector, connect, createWalletsIfNeeded, onWalletAdd])

  const options = useMemo(
    () => [
      {
        arrowHidden: true,
        label: 'Add Wallet',
        iconGlyph: plusIcon,
        iconProps: { width: 17, height: 18 },
        onPress: testWalletconnect,
      },
    ],
    [testWalletconnect],
  )

  return (
    <Column backgroundColor="backgroundAccent" stretch>
      <StatusBar barStyle="light-content" />

      <Column {...pick(rest)} stretch>
        <Header onAction={handleHeaderAction} />
        <Row position="absolute" right={25}>
          <HeaderButton onPress={handleAddWallet}>
            <ThreeDotsIcon fill="text" />
          </HeaderButton>
        </Row>
        <Row backgroundColor="background" height="8px" my={4} fullWidth />
        <LightSectionControl
          items={sections}
          selectedValue={currentSection}
          onChange={(value) => setCurrentSection(value as Section)}
        />

        <SheetContainer>
          {currentSection === Section.wallet && (
            <Wallets onAdd={testWalletconnect} onSelect={onWalletSelect} />
          )}
          {currentSection === Section.transactions && (
            <Transactions onSelect={onTransactionSelect} />
          )}
          {currentSection === Section.requests && <Requests onAccept={onRequestAccept} />}
        </SheetContainer>

        <Row backgroundColor="background" height="2px" fullWidth />
      </Column>
      <ActionSheet options={options} ref={actionSheetRef} title="Wallet options" />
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
