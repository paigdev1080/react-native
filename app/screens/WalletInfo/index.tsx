import React, { useMemo, useState } from 'react'
import { StatusBar } from 'react-native'
import { useQuery } from '@apollo/client'
import { StackScreenProps } from '@react-navigation/stack'
import { pick } from '@styled-system/props'
import { MarginProps } from 'styled-system'

import walletQuery from 'graphql/queries/wallet.graphql'

import { SectionControl } from 'components/blocks'
import { Column, ScreenGradientBackground, ScreenShadowContainer } from 'components/ui'

import Chart from './Chart'
import Header from './Header'
import { Content } from './styles'
import Transactions from './Transactions'

type Props = StackScreenProps<Record<string, any | undefined>, string> &
  MarginProps & {
    onBack?: () => void
    onTransactionSelect?: (transaction: Api.Transaction) => void
  }

enum Section {
  transactions = 1,
  chart,
}

function WalletInfoScreen({ route, onBack, onTransactionSelect, ...rest }: Props) {
  const [currentSection, setCurrentSection] = useState<Section>(Section.transactions)
  const { data } = useQuery(walletQuery, {
    variables: { id: route?.params?.walletId },
    skip: !route?.params?.walletId,
  })

  // TODO: localize
  const sections = useMemo(
    () => [
      { value: Section.transactions, label: 'Transactions' },
      {
        value: Section.chart,
        label: 'Price Chart',
      },
    ],
    [],
  )

  return (
    <Column stretch>
      <StatusBar barStyle="light-content" />
      <ScreenGradientBackground />

      <Column {...pick(rest)} stretch>
        <Header wallet={data?.wallet} onBack={onBack} />

        <Column px={6}>
          <SectionControl
            items={sections}
            selectedValue={currentSection}
            light
            onChange={(value) => setCurrentSection(value as Section)}
          />
        </Column>

        <Content>
          {currentSection === Section.transactions && (
            <Transactions wallet={data?.wallet} onItemSelect={onTransactionSelect} />
          )}
          {currentSection === Section.chart && <Chart wallet={data?.wallet} />}
        </Content>

        <ScreenShadowContainer hideTop />
      </Column>
    </Column>
  )
}

WalletInfoScreen.defaultProps = {
  onBack: undefined,
  onTransactionSelect: undefined,
}

export default WalletInfoScreen
