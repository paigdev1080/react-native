import React, { useCallback, useEffect, useState } from 'react'
import { useQuery } from '@apollo/client'
import { StackScreenProps } from '@react-navigation/stack'
import { DateTime } from 'luxon'
import numeral from 'numeral'

import stakeByPoolAndWalletQuery from 'graphql/queries/stakeByPoolAndWallet.graphql'
import stakingPoolQuery from 'graphql/queries/stakingPool.graphql'

// import { profitIcon } from 'assets/images'
import { Coin, StakingPool } from 'constants/enums'
import { BSC_SCAN_WALLET_ADDRESS_URL, PANCAKE_SWAP_URL, SYSTEM_FEE } from 'constants/values'

import { useScopedI18n } from 'services/i18n'
import TokensService from 'services/tokens'
import { getCAKEInfo } from 'services/web3/contracts'

import Utils from 'utils'

import { Button } from 'components/blocks'
import { SystemFeeModal } from 'components/blocks/modals'
import { Column, /* Image, */ Row, Text } from 'components/ui'

import Chart from './Chart'
import LinkItem from './LinkItem'
// import { FlatList, ItemSeparator } from './styles'
// import TransactionItem from './TransactionItem'

type Props = StackScreenProps<Record<string, any | undefined>, string> & {
  onStake?: () => void
  onUnstake?: (pool: StakingPool, walletId: string) => void
  onURLOpen?: (url: string) => void
}

// TODO: finish transaction list !!
function DeFiDetailScreen({ route, onStake, onUnstake, onURLOpen }: Props) {
  const [info, setInfo] = useState<any | undefined>(undefined)
  const [cakeUsdt, setCakeUsdt] = useState(0)
  const [systemFeeModalVisible, setSystemFeeModalVisible] = useState(false)
  const s = useScopedI18n('screen.defi')

  const { data: stakeData } = useQuery(stakeByPoolAndWalletQuery, {
    variables: {
      pool: route?.params?.pool,
      walletId: route?.params?.walletId,
    },
    skip: !route?.params?.pool || !route?.params?.walletId,
  })
  const stake = stakeData?.stakeByPoolAndWallet

  const { data: stakingPoolData } = useQuery(stakingPoolQuery, {
    variables: { name: StakingPool.AutoCAKE },
  })

  const handleUnstake = useCallback(() => {
    const pool = route?.params?.pool
    const walletId = route?.params?.walletId
    if (!pool || !walletId) return

    onUnstake?.(pool, walletId)
  }, [route, onUnstake])

  useEffect(() => {
    // TODO: cache somewhere
    TokensService.getTokenInfo(Coin.CAKE).then((result) => {
      setCakeUsdt(Number(result?.price ?? 0))
    })
  }, [])

  useEffect(() => {
    // TODO: there should be good way to get wallet info by coin type from somewhere
    //  even without using `useApp` hook
    if (!stake?.wallet?.address) return
    getCAKEInfo(stake.wallet.address).then(setInfo)
  }, [stake])

  // const renderItem = useCallback(
  //   ({ item }) => <TransactionItem mx={5} my={4} transaction={item} />,
  //   [],
  // )

  // TODO: add proper utility function to check for minor balances
  const unstakeDisabled = Number(Utils.Currency.format(stake?.totalAmount ?? 0, 'long')) < 0.000001
  // --

  return (
    <>
      <Column fullHeight justifyBetween stretch>
        <Column stretch>
          <Column mb={25} mx={5}>
            {/* Stake balance & graph */}
            <Row pb={18} pt={21} justifyBetween>
              <Column>
                <Column pb={1}>
                  <Text color="textDustyGrey" fontSize={12}>
                    CAKE STAKED (COMPOUNDING)
                  </Text>
                </Column>
                <Row mb={2} mt={2} alignEnd>
                  <Text fontSize={18} medium>
                    {Utils.Currency.format(stake?.totalAmount, 'long')}CAKE
                  </Text>
                  {/* NOTE: temporary disabling profit */}
                  {/* <Row pl={3} alignCenter> */}
                  {/*  <Image height={5} mr={2} source={profitIcon} width={9} /> */}
                  {/*  <Text color="textJade" fontSize={12} medium> */}
                  {/*    26.00% */}
                  {/*  </Text> */}
                  {/* </Row> */}
                </Row>
                <Column pt={1}>
                  <Text color="textDustyGrey" fontSize={12}>
                    ${Utils.Currency.format(cakeUsdt * Number(stake?.totalAmount), 'medium')}
                  </Text>
                </Column>
              </Column>

              <Chart color="textJade" walletId={stake?.wallet?.id} />
            </Row>

            {/* Stake more info */}
            <Column>
              <Column backgroundColor="list.border.color" height={1} />
              <Row mt={5} justifyBetween>
                <Column>
                  <Text color="textDustyGrey" fontSize={12}>
                    Total staked
                  </Text>
                  <Text color="textPrimary" fontSize={12} mt={2}>
                    {numeral(info?.totalPoolStakedAmount).format('0,0')} CAKE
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
              <Column backgroundColor="list.border.color" height={1} mt={5} />
            </Column>

            {/* Buttons */}
            <Row mb={35} mt={15} justifyBetween>
              <Button
                title={s('button.explorer')}
                secondary
                stretch
                onPress={() => {
                  onURLOpen?.(`${BSC_SCAN_WALLET_ADDRESS_URL}${stake?.wallet?.address}`)
                }}
              />
              <Row mx={3} />
              <Button
                title={s('button.projectSite')}
                secondary
                stretch
                onPress={() => {
                  onURLOpen?.(PANCAKE_SWAP_URL)
                }}
              />
            </Row>

            {/* Stake links */}
            <Row justifyBetween>
              <Column>
                <Column pb={1}>
                  <Text color="textDustyGrey" fontSize={12}>
                    RECENT CAKE PROFIT
                  </Text>
                </Column>
                <Column mb={2} mt={2}>
                  <Text fontSize={18} medium>
                    {Utils.Currency.format(info?.profit, 'long')}
                  </Text>
                </Column>
                <Column pt={1}>
                  <Text color="textDustyGrey" fontSize={12}>
                    ${Utils.Currency.format(cakeUsdt * Number(info?.profit), 'medium')}
                  </Text>
                </Column>
              </Column>

              <Row>
                <Column alignEnd>
                  {(info?.withdrawUnlockAt?.diff(DateTime.local()) ?? 0) > 0 && (
                    <>
                      <LinkItem
                        text={`${numeral(info?.withdrawFee).format('0.[00]')}% unstaking fee until`}
                      />
                      <LinkItem
                        my={2}
                        text={`${info?.withdrawUnlockAt
                          ?.diff(DateTime.local())
                          .toFormat(`dd'd':hh'h':mm'm'`)}`}
                      />
                    </>
                  )}
                  <LinkItem
                    text={`Performance Fee ${numeral(info?.performanceFee).format('0.[00]')}%`}
                  />
                  <LinkItem
                    mt={2}
                    text={`SappChat Fee: ${numeral(SYSTEM_FEE).format('0%')}`}
                    onPress={() => {
                      setSystemFeeModalVisible(true)
                    }}
                  />
                </Column>
              </Row>
            </Row>
          </Column>

          {/* Transaction lists */}
          {/* TODO: doesn't work any good atm */}
          {/* {!!stake?.deFiTransactions?.length && ( */}
          {/*  <Column> */}
          {/*    <Column mx={5}> */}
          {/*      <Text fontSize={16} semiBold> */}
          {/*        Transaction */}
          {/*      </Text> */}
          {/*    </Column> */}

          {/*    <FlatList */}
          {/*      ItemSeparatorComponent={ItemSeparator} */}
          {/*      data={stake.deFiTransactions} */}
          {/*      mt={2} */}
          {/*      renderItem={renderItem} */}
          {/*    /> */}
          {/*  </Column> */}
          {/* )} */}
        </Column>

        <Row px={5} justifyBetween>
          <Button title={s('button.stake')} primary stretch onPress={onStake} />
          <Row mx={3} />
          <Button
            disabled={unstakeDisabled}
            title={s('button.unstake')}
            primary
            stretch
            onPress={handleUnstake}
          />
        </Row>
      </Column>
      <SystemFeeModal
        visible={systemFeeModalVisible}
        onHide={() => {
          setSystemFeeModalVisible(false)
        }}
      />
    </>
  )
}

export default DeFiDetailScreen
