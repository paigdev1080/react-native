import React from 'react'

import { Button, Column, Row, Text } from 'components/ui'

import { HalfWidth } from '../styles'

type Props = {
  onConfirmStakePress?: () => void
}

function StakeTab({ onConfirmStakePress, ...rest }: Props) {
  return (
    <Column fullHeight justifyBetween>
      <Column px={5}>
        {/* Balance */}
        <Row mb={25} justifyCenter noShrink>
          <HalfWidth>
            <Text color="textDustyGrey" fontSize={1}>
              Balance
            </Text>
          </HalfWidth>
          <HalfWidth>
            <Text fontSize={1} semiBold>
              10 CAKE
            </Text>
            <Column pb={1} pt={2} />
            <Text color="textDustyGrey" fontSize={1}>
              = 121.63 USD
            </Text>
          </HalfWidth>
        </Row>

        {/* Amount staking */}
        <Row mb={25} justifyCenter noShrink>
          <HalfWidth>
            <Text color="textDustyGrey" fontSize={1}>
              Amout staking
            </Text>
          </HalfWidth>
          <HalfWidth>
            <Text fontSize={1} semiBold>
              5 CAKE
            </Text>
            <Column pb={1} pt={2} />
            <Text color="textDustyGrey" fontSize={1}>
              = 0.01 USD
            </Text>
          </HalfWidth>
        </Row>

        {/* Total */}
        <Row mb={25} justifyCenter noShrink>
          <HalfWidth>
            <Text color="textDustyGrey" fontSize={1}>
              Total
            </Text>
          </HalfWidth>
          <HalfWidth>
            <Text fontSize={1} semiBold>
              15 CAKE
            </Text>
            <Column pb={1} pt={2} />
            <Text color="textDustyGrey" fontSize={1}>
              = 0.01 USD
            </Text>
          </HalfWidth>
        </Row>
      </Column>
      <Column px={5}>
        <Button title="CONFIRM STAKE" onPress={onConfirmStakePress} />
      </Column>
    </Column>
  )
}

export default StakeTab
