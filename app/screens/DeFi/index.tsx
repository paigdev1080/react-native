import React from 'react'
import { StackScreenProps } from '@react-navigation/stack'
import { pick } from '@styled-system/props'

import { StakeListItem } from 'components/blocks/ListItems'
import { Column } from 'components/ui'

import Header from './Header'

type Props = StackScreenProps<Record<string, any | undefined>, string>

function DeFiScreen({ ...rest }: Props) {
  return (
    <Column stretch>
      <Column {...pick(rest)} stretch>
        <Header />

        <Column stretch>
          <StakeListItem />
        </Column>
      </Column>
    </Column>
  )
}

export default DeFiScreen
