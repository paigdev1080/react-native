import React from 'react'

import { arrowExchangeIcon } from 'assets/images'

import { Button, Column, Icon, Row, Text } from 'components/ui'

import DeFiStakeSlider from '../../Slider'
import CurrencyCard from './CurrencyCard'
import Input from './Input'
import Tag from './Tag'

type Props = {
  onSwapPress?: () => void
}

function SwapTab({ onSwapPress, ...rest }: Props) {
  return (
    <Column fullHeight justifyBetween>
      <Column px={5}>
        <Text fontSize={3} lineHeight={27} alignCenter bold>
          In order to stake CAKE you{'\n'}need to swap it first
        </Text>

        <Row mb={7} mt={6} alignCenter justifyBetween>
          <CurrencyCard coin="bitcoin" />
          <Icon glyph={arrowExchangeIcon} size={28} tintColor="genericControlSecondary" />
          <CurrencyCard coin="tron" />
        </Row>

        <Column mb={4}>
          <Text fontSize={2} semiBold>
            Amount
          </Text>
          <Input />
          <Text fontSize={0}>Balance: 1.2356</Text>
        </Column>

        <DeFiStakeSlider />

        <Row mt={7} justifyBetween>
          <Tag title="25%" />
          <Tag title="50%" />
          <Tag title="70%" />
          <Tag title="Use Max" />
        </Row>
      </Column>
      <Column px={5}>
        <Button title="SWAP" onPress={onSwapPress} />
      </Column>
    </Column>
  )
}

export default SwapTab
