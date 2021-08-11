import React, { useCallback, useState } from 'react'
import { StackScreenProps } from '@react-navigation/stack'

import { Column, Row, ScrollView, Text } from 'components/ui'

import Arc from './Arc'
import { Separator } from './styles'

type Props = StackScreenProps<Record<string, any | undefined>, string>

function DeFiCountdownScreen(props: Props) {
  const [width, setWidth] = useState(0)

  const handleLayout = useCallback(({ nativeEvent }) => {
    setWidth(nativeEvent?.layout?.width ?? 0)
  }, [])

  return (
    <ScrollView py={8}>
      <Column stretch onLayout={handleLayout}>
        <Arc width={width} flip />
        <Column alignCenter>
          <Row height={96} alignCenter>
            <Text fontSize={7} bold>
              Coming soon
            </Text>
          </Row>
        </Column>
        <Arc width={width} />
        <Separator mt={7} />
        <Text mt={7} mx={6} alignCenter>
          DeFi feature will allow you to earn crypto while using SappChat application. We have
          created an innovative and simple flow on utilising staking through an uniform interface.
        </Text>
      </Column>
    </ScrollView>
  )
}

export default DeFiCountdownScreen
