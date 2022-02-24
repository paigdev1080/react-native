import React, { useCallback, useEffect, useMemo, useState } from 'react'
import { useNavigation } from '@react-navigation/native'
import { StackScreenProps } from '@react-navigation/stack'

import ThreeDotsIcon from 'assets/images/threeDots.svg'

import t from 'services/i18n'
import { showError } from 'services/toast'
import { useWalletConnect } from 'services/walletconnect'

import { LightSectionControl } from 'components/blocks'
import { ActionSheet, HeaderButton } from 'components/new/ui'
import { Column, Row } from 'components/ui'

import Header from './Header'
import Requests from './Requests'
import Transactions from './Transactions'
import Wallets from './Wallets'

type Props = StackScreenProps<Record<string, any | undefined>, string> & {
  onRequest?: () => void
  onRequestAccept?: (request: Api.Request) => void
  onSend?: () => void
  onTransactionSelect?: (transaction: Api.Transaction) => void
  onWalletAdd?: () => void
  onWalletSelect?: (wallet: App.Wallet) => void
}

enum Option {
  AddWallet = 1,
  ImportWallets,
}

enum Section {
  Wallet = 1,
  TransactionList,
  RequestList,
}

function WalletScreen({
  onRequest,
  onRequestAccept,
  onSend,
  onTransactionSelect,
  onWalletAdd,
  onWalletSelect,
}: Props) {
  const [currentSection, setCurrentSection] = useState<Section>(Section.Wallet)
  const [actionSheetVisible, setActionSheetVisible] = useState(false)

  const navigation = useNavigation<any>()
  const { connect, createWalletsIfNeeded } = useWalletConnect()

  const options = useMemo(
    () => [
      {
        id: Option.AddWallet,
        title: 'Add Wallet',
      },
      {
        id: Option.ImportWallets,
        title: 'Import Wallets',
      },
    ],
    [],
  )

  const sections = useMemo(
    () => [
      { value: Section.Wallet, label: t('screen.wallet.sections.wallet') },
      { value: Section.RequestList, label: t('screen.wallet.sections.requests') },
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

  const importWallets = useCallback(async () => {
    try {
      const accounts = await connect()
      await createWalletsIfNeeded(accounts)
    } catch (error: any) {
      showError({
        title: t('common.toastMessage.error.title'),
        message: error.message,
      })
    }
  }, [connect, createWalletsIfNeeded])

  const handleActionSheetClose = useCallback(
    (optionId) => {
      setActionSheetVisible(false)
      switch (optionId) {
        case Option.AddWallet:
          onWalletAdd?.()
          break
        case Option.ImportWallets:
          importWallets().then()
          break
        default:
          break
      }
    },
    [importWallets, onWalletAdd],
  )

  useEffect(() => {
    navigation.setOptions({
      renderAccessory: ({ tintColor }) => (
        <HeaderButton
          width="54px"
          onPress={() => {
            setActionSheetVisible(true)
          }}
        >
          <ThreeDotsIcon fill={tintColor} height={16} width={4} />
        </HeaderButton>
      ),
    })
  }, [navigation])

  return (
    <Column backgroundColor="backgroundAccent" stretch>
      <Header onAction={handleHeaderAction} />
      <Row backgroundColor="background" height="8px" fullWidth />
      <LightSectionControl
        items={sections}
        selectedValue={currentSection}
        onChange={(value) => setCurrentSection(value as Section)}
      />
      <Column backgroundColor="backgroundAccent" stretch>
        {currentSection === Section.Wallet && <Wallets onSelect={onWalletSelect} />}
        {currentSection === Section.TransactionList && (
          <Transactions onSelect={onTransactionSelect} />
        )}
        {currentSection === Section.RequestList && <Requests onAccept={onRequestAccept} />}
      </Column>
      <Row backgroundColor="background" height="2px" fullWidth />
      <ActionSheet
        options={options}
        title="Wallet options"
        visible={actionSheetVisible}
        onClose={handleActionSheetClose}
      />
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
