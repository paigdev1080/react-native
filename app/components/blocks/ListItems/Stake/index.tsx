import React from 'react'

import { Column, CurrencyIcon, Row, Text } from 'components/ui'

import { Container } from './styles'

type Props = {
  onPress?: () => void
}

function StakeListItem({ onPress }: Props) {
  return (
    <Container pb={5} pt={6} px={5} onPress={onPress}>
      <Row alignCenter justifyBetween>
        <Column>
          <Row alignCenter>
            <CurrencyIcon coin="bitcoin" size={32} />
            <Column pl={4}>
              <Text color="textSuccess" fontSize={10} semiBold>
                STAKED
              </Text>
              <Text color="textPrimary" fontSize={14} mt={1} semiBold>
                Auto CAKE
              </Text>
              <Text color="textDustyGrey" fontSize={12} mt={1}>
                Automatic restaking
              </Text>
            </Column>
          </Row>
        </Column>

        <Column alignEnd>
          <Text color="textSuccess" fontSize={12}>
            245CAKE (+21)
          </Text>
          <Text color="textDustyGrey" fontSize={12} mt={2}>
            $2659 (+$256)
          </Text>
        </Column>
      </Row>

      <Column backgroundColor="list.border.color" height={1} mb={5} mt={5} />

      <Row alignCenter justifyBetween>
        <Column>
          <Text color="textDustyGrey" fontSize={12}>
            Total staked
          </Text>
          <Text color="textPrimary" fontSize={12} mt={2}>
            92,552,240 CAKE
          </Text>
        </Column>

        <Column>
          <Text color="textDustyGrey" fontSize={12}>
            Ends in
          </Text>
          <Text color="textPrimary" fontSize={12} mt={2}>
            1,772,739 blocks
          </Text>
        </Column>

        <Column>
          <Text color="textDustyGrey" fontSize={12}>
            APY
          </Text>
          <Text color="textPrimary" fontSize={12} mt={2}>
            96.68%
          </Text>
        </Column>
      </Row>
    </Container>
  )
}

StakeListItem.defaultProps = {
  onPress: undefined,
}

export default StakeListItem
