import React from 'react'
import { StackScreenProps } from '@react-navigation/stack'

import { SafeAreaView } from 'services/safeArea'

import { Button, Column, Row, Text } from 'components/ui'

type Props = StackScreenProps<Record<string, any | undefined>, string>

function DeFiDetailScreen({ ...rest }: Props) {
  return (
    <SafeAreaView bottom>
      <Column fullHeight justifyBetween stretch>
        <Text>Content here</Text>

        <Row mx={5} justifyBetween>
          <Button title="+ STAKE" stretch />
          <Row mx={3} />
          <Button title="- UNSTAKE" stretch />
        </Row>
      </Column>
    </SafeAreaView>
  )
}

export default DeFiDetailScreen
