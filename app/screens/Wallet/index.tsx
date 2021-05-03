import React, { useCallback, useMemo, useState } from 'react'
import { StatusBar } from 'react-native'
import BottomSheet from '@gorhom/bottom-sheet'
import { StackScreenProps } from '@react-navigation/stack'
import { pick } from '@styled-system/props'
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
    onSend?: () => void
  }

enum Sections {
  wallet = 1,
  transactions,
  requests,
}

function WalletScreen({ onRequest, onSend, ...rest }: Props) {
  const [containerHeight, setContainerHeight] = useState(0)
  const [headerOpacity, setHeaderOpacity] = useState(1)
  const [currentSection, setCurrentSection] = useState<Sections>(Sections.wallet)

  // TODO: localize
  const sections = useMemo(
    () => [
      { value: Sections.wallet, label: 'Wallet' },
      {
        value: Sections.transactions,
        label: 'Transactions',
      },
      { value: Sections.requests, label: 'Requests' },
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

  return (
    <Column stretch>
      <StatusBar barStyle="light-content" />
      <ScreenGradientBackground />

      <Column {...pick(rest)} stretch onLayout={handleContainerLayout}>
        <Header height={HEADER_HEIGHT} opacity={headerOpacity} onAction={handleHeaderAction} />

        <BottomSheet
          backgroundComponent={() => null}
          handleComponent={() => (
            <Column px={6}>
              <SectionControl
                items={sections}
                selectedValue={currentSection}
                light
                onChange={(value) => setCurrentSection(value as Sections)}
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
            {currentSection === Sections.wallet && <Wallets />}
            {currentSection === Sections.transactions && <Transactions />}
            {currentSection === Sections.requests && <Requests />}
          </SheetContainer>
        </BottomSheet>

        <ScreenShadowContainer hideTop />
      </Column>
    </Column>
  )
}

WalletScreen.defaultProps = {
  onRequest: undefined,
  onSend: undefined,
}

export default WalletScreen
