import React, { useEffect, useMemo, useState } from 'react'
import { useQuery } from '@apollo/client'
import { StackScreenProps } from '@react-navigation/stack'
import { DateTime } from 'luxon'
import numeral from 'numeral'

import stakeByPoolAndWalletQuery from 'graphql/queries/stakeByPoolAndWallet.graphql'

// import { profitIcon } from 'assets/images'
import { Coin } from 'constants/enums'
import { BSC_SCAN_WALLET_ADDRESS_URL, PANCAKE_SWAP_URL } from 'constants/values'

import TokensService from 'services/tokens'
import { getCAKEInfo } from 'services/web3/contracts'

import { Button as DefaultBtn, Column, /* Image, */ Row, Text } from 'components/ui'

import Button from './Button'
import Chart from './Chart'
import HelpModal from './HelpModal'
import LinkItem from './LinkItem'
// import { FlatList, ItemSeparator } from './styles'
// import TransactionItem from './TransactionItem'

type Props = StackScreenProps<Record<string, any | undefined>, string> & {
  onStake?: () => void
  onUnstake?: () => void
  onURLOpen?: (url: string) => void
}

// TODO: finish transaction list !!
function DeFiDetailScreen({ route, onStake, onUnstake, onURLOpen }: Props) {
  const [info, setInfo] = useState<any | undefined>(undefined)
  const [cakeUsdt, setCakeUsdt] = useState(0)
  const [helpVisible, setHelpVisible] = useState(false)

  const { data: stakeData } = useQuery(stakeByPoolAndWalletQuery, {
    variables: {
      pool: route?.params?.pool,
      walletId: route?.params?.walletId,
    },
    skip: !route?.params?.pool || !route?.params?.walletId,
  })
  const stake = stakeData?.stakeByPoolAndWallet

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

  const profitText = useMemo(() => {
    const profitNumber = Number(info?.profit)
    if (!profitNumber || profitNumber < 0.000001) return '—'

    return numeral(Number(profitNumber)).format('0,0.0000[00]')
  }, [info])

  // const renderItem = useCallback(
  //   ({ item }) => <TransactionItem mx={5} my={4} transaction={item} />,
  //   [],
  // )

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
                    {numeral(stake?.totalAmount).format('0,0.0000[00]')}CAKE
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
                    ${numeral(cakeUsdt * Number(stake?.totalAmount)).format('0,0.00[00]')}
                  </Text>
                </Column>
              </Column>

              <Chart color="textJade" walletId={stake?.wallet?.id} />
            </Row>

            {/* Stake more info */}
            <Column>
              <Column backgroundColor="list.border.color" height={1} mb={18} />
              <Row alignCenter justifyBetween>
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
                    Ends in
                  </Text>
                  <Text color="textPrimary" fontSize={12} mt={2}>
                    —
                  </Text>
                </Column>

                <Column>
                  <Text color="textDustyGrey" fontSize={12}>
                    APY
                  </Text>
                  <Text color="textPrimary" fontSize={12} mt={2}>
                    —
                  </Text>
                </Column>
              </Row>
              <Column backgroundColor="list.border.color" height={1} mt={15} />
            </Column>

            {/* Buttons */}
            <Row mb={35} mt={15} justifyBetween>
              <Button
                title="Explorer"
                onPress={() => {
                  onURLOpen?.(`${BSC_SCAN_WALLET_ADDRESS_URL}${stake?.wallet?.address}`)
                }}
              />
              <Row mx={3} />
              <Button
                title="Project site"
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
                    {profitText}
                  </Text>
                </Column>
                <Column pt={1}>
                  <Text color="textDustyGrey" fontSize={12}>
                    ${numeral(cakeUsdt * Number(info?.profit)).format('0,0.00[00]')}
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
                        text={`${info?.withdrawUnlockAt
                          ?.diff(DateTime.local())
                          .toFormat(`dd'd':hh'h':mm'm'`)}`}
                      />
                    </>
                  )}
                  <LinkItem
                    text={`Performance Fee ${numeral(info?.performanceFee).format('0.[00]')}%`}
                  />
                  <LinkItem text="SappChat Fee: 1%" />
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
          <DefaultBtn title="+ STAKE" stretch onPress={onStake} />
          <Row mx={3} />
          <DefaultBtn title="- UNSTAKE" stretch onPress={onUnstake} />
        </Row>
      </Column>

      {/* TODO: not used atm. needs refactoring */}
      <HelpModal
        visible={helpVisible}
        onHide={() => {
          setHelpVisible(false)
        }}
      >
        <Column>
          <Text fontSize={2} alignCenter bold>
            SappChat Fee: 1%
          </Text>
          <Column my={3} />
          <Text color="textDustyGrey" fontSize={1}>
            Amet minim mollit non deserunt ullamco est sit aliqua dolor do amet sint. Velit officia
            consequat duis enim velit mollit. Exercitation veniam consequat sunt nostrud amet.
          </Text>
        </Column>
      </HelpModal>
    </>
  )
}

export default DeFiDetailScreen
