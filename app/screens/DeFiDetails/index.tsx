import React from 'react'
import { StackScreenProps } from '@react-navigation/stack'

import { profitIcon } from 'assets/images'

import { SafeAreaView } from 'services/safeArea'

import { Button as DefaultBtn, Column, DashedLine, Image, Row, Text } from 'components/ui'

import Button from './Button'
import { FlatList, ItemSeparator, Link } from './styles'
import TransactionItem from './TransactionItem'

type Props = StackScreenProps<Record<string, any | undefined>, string>

type LinkItemProps = {
  text: string
}

const data = [{ type: 'swap' }, { type: 'credit' }, { type: 'debit' }]

function DeFiDetailScreen({ ...rest }: Props) {
  const LinkItem = ({ text }: LinkItemProps) => (
    <Link>
      <Column mb={3}>
        <Text color="textSuccess" fontSize={12} pb={1.1}>
          {text}
        </Text>
        <DashedLine />
      </Column>
    </Link>
  )

  const renderItem = ({ item }) => <TransactionItem transactionType={item.type} />

  const TransactionList = () => (
    <FlatList
      ItemSeparatorComponent={ItemSeparator}
      data={data}
      keyExtractor={(item, index) => index.toString()}
      mt={2}
      renderItem={renderItem}
    />
  )

  return (
    <SafeAreaView bottom>
      <Column fullHeight justifyBetween stretch>
        <Column mx={5}>
          {/* Stake balance & graph */}
          <Column pb={18} pt={21}>
            <Column pb={1}>
              <Text color="textDustyGrey" fontSize={12}>
                CAKE STAKED (COMPOUNDING)
              </Text>
            </Column>
            <Row mb={2} mt={2} alignEnd>
              <Text fontSize={18} medium>
                245CAKE (+21)
              </Text>
              <Row pl={3} alignCenter>
                <Image height={4.89} mr={1} source={profitIcon} width={8.79} />
                <Text color="textJade" fontSize={12} medium>
                  26.00%
                </Text>
              </Row>
            </Row>
            <Column pt={1}>
              <Text color="textDustyGrey" fontSize={12}>
                $2659 (+$256)
              </Text>
            </Column>
          </Column>

          {/* Stake more info */}
          <Column>
            <Column backgroundColor="list.border.color" height={1} mb={18} />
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
            <Column backgroundColor="list.border.color" height={1} mt={15} />
          </Column>

          {/* Buttons */}
          <Row mb={35} mt={15} justifyBetween>
            <Button title="Explorer" />
            <Row mx={3} />
            <Button title="Project site" />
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
                  0.03877
                </Text>
              </Column>
              <Column pt={1}>
                <Text color="textDustyGrey" fontSize={12}>
                  $0.51
                </Text>
              </Column>
            </Column>

            <Row>
              <Column mb={25} alignEnd>
                <LinkItem text="0.1% unstaking fee until" />
                <LinkItem text="2d:20h:8m" />
                <LinkItem text="Perfomance Fee 2%" />
                <LinkItem text=" SappChat Fee: 1%" />
              </Column>
            </Row>
          </Row>

          {/* Transaction lists */}
          <Column>
            <Text fontSize={16} semiBold>
              Transaction
            </Text>

            <TransactionList />
          </Column>
        </Column>

        <Row mx={5} justifyBetween>
          <DefaultBtn title="+ STAKE" stretch />
          <Row mx={3} />
          <DefaultBtn title="- UNSTAKE" stretch />
        </Row>
      </Column>
    </SafeAreaView>
  )
}

export default DeFiDetailScreen
