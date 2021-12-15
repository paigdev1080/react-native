import React, { useEffect, useState } from 'react'
import { useQuery } from '@apollo/client'

import stakingPoolQuery from 'graphql/queries/stakingPool.graphql'

import { Coin, StakingPool } from 'constants/enums'
import { COIN } from 'constants/wallet'

import TokensService from 'services/tokens'
import { getCAKETotalPoolStakedAmount } from 'services/web3/contracts'

import Utils from 'utils'

import { Column, CurrencyIcon, Row, Text } from 'components/ui'

import { Container } from './styles'

type Props = {
  stake?: any // TODO: add API type
  onPress?: () => void
}

function StakeListItem({ stake, onPress }: Props) {
  const [totalStakedAmount, setTotalStakedAmount] = useState('0')
  const [cakeUsdt, setCakeUsdt] = useState(0)

  const { data: stakingPoolData } = useQuery(stakingPoolQuery, {
    variables: { name: StakingPool.AutoCAKE },
  })

  useEffect(() => {
    // TODO: cache somewhere
    getCAKETotalPoolStakedAmount().then(setTotalStakedAmount)
    TokensService.getTokenInfo(Coin.CAKE).then((result) => {
      setCakeUsdt(Number(result?.price ?? 0))
    })
  }, [])

  return (
    <Container pb={5} pt={6} px={5} onPress={onPress}>
      <Row alignCenter justifyBetween>
        <Column>
          <Row alignCenter>
            <CurrencyIcon coin={COIN.cake} size={32} />
            <Column pl={4}>
              <Text color="textSuccess" fontSize={10} semiBold>
                STAKED
              </Text>
              <Text color="textPrimary" fontSize={14} mt={1} semiBold>
                {stake?.pool}
              </Text>
              <Text color="textDustyGrey" fontSize={12} mt={1}>
                Automatic restaking
              </Text>
            </Column>
          </Row>
        </Column>

        <Column alignEnd>
          <Text color="textSuccess" fontSize={12}>
            {Utils.Currency.format(stake?.totalAmount, 'long')}CAKE
          </Text>
          <Text color="textDustyGrey" fontSize={12} mt={2}>
            ${Utils.Currency.format(cakeUsdt * Number(stake?.totalAmount), 'medium')}
          </Text>
        </Column>
      </Row>

      <Column backgroundColor="list.border.color" height={1} mb={5} mt={5} />

      <Row justifyBetween>
        <Column>
          <Text color="textDustyGrey" fontSize={12}>
            Total staked
          </Text>
          <Text color="textPrimary" fontSize={12} mt={2}>
            {Utils.Currency.format(totalStakedAmount, '0,0')} CAKE
          </Text>
        </Column>
        <Column>
          <Text color="textDustyGrey" fontSize={12}>
            APY
          </Text>
          <Text color="textPrimary" fontSize={12} mt={2}>
            {Utils.Currency.format(stakingPoolData?.stakingPool?.apy, '0,0.00')}%
          </Text>
        </Column>
      </Row>
    </Container>
  )
}

StakeListItem.defaultProps = {
  stake: undefined,
  onPress: undefined,
}

export default StakeListItem
