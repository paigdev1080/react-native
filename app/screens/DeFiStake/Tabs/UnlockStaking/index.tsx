import React from 'react'

import { Button, Column, Row, Text } from 'components/ui'

import { HalfWidth } from '../styles'
import SwapDetailIcon from './SwapDetailIcon'

type Props = {
  onUnlockPress?: () => void
}

function UnlockStakingTab({ onUnlockPress, ...rest }: Props) {
  return (
    <Column fullHeight justifyBetween>
      <Column px={5}>
        {/* Balance */}
        <Row mb={25} justifyCenter noShrink>
          <HalfWidth>
            <Row alignCenter>
              <Text color="textDustyGrey" fontSize={1}>
                Balance
              </Text>
              <SwapDetailIcon firstCoin="bitcoin" ml={3} secondCoin="bitcoin" />
            </Row>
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

        {/* SappChat fee */}
        <Row mb={25} justifyCenter noShrink>
          <HalfWidth>
            <Text color="textDustyGrey" fontSize={1}>
              SappChat Fee
            </Text>
          </HalfWidth>
          <HalfWidth>
            <Text fontSize={1} semiBold>
              1%
            </Text>
            <Column pb={1} pt={2} />
            <Text fontSize={1} semiBold>
              0.01 CAKE
            </Text>
            <Column pb={1} pt={2} />
            <Text color="textDustyGrey" fontSize={1}>
              = 2.5 USD
            </Text>
          </HalfWidth>
        </Row>

        {/* Transaction fee */}
        <Row mb={25} justifyCenter noShrink>
          <HalfWidth>
            <Text color="textDustyGrey" fontSize={1}>
              Transaction Fee
            </Text>
          </HalfWidth>
          <HalfWidth>
            <Text fontSize={1} semiBold>
              0.01%
            </Text>
            <Column pb={1} pt={2} />
            <Text fontSize={1} semiBold>
              0.0003 ETH
            </Text>
            <Column pb={1} pt={2} />
            <Text color="textDustyGrey" fontSize={1}>
              = 0.01 USD
            </Text>
          </HalfWidth>
        </Row>

        {/* Time */}
        <Row justifyCenter noShrink>
          <HalfWidth>
            <Text color="textDustyGrey" fontSize={1}>
              Time
            </Text>
          </HalfWidth>
          <HalfWidth>
            <Text fontSize={1} semiBold>
              12:12 15/12/2019
            </Text>
          </HalfWidth>
        </Row>
      </Column>
      <Column px={5}>
        <Button title="UNLOCK STAKING" onPress={onUnlockPress} />
      </Column>
    </Column>
  )
}

export default UnlockStakingTab
