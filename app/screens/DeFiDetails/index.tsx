import React, { useState } from 'react'
import { StackScreenProps } from '@react-navigation/stack'

import { profitIcon } from 'assets/images'

import { Button as DefaultBtn, Column, Image, Row, Text } from 'components/ui'

import Button from './Button'
import Chart from './Chart'
import HelpModal from './HelpModal'
import LinkItem from './LinkItem'
import { FlatList, ItemSeparator } from './styles'
import TransactionItem from './TransactionItem'

type Props = StackScreenProps<Record<string, any | undefined>, string> & {
  onStake: () => void
  onUnstake: () => void
}

const data = [{ type: 'swap' }, { type: 'credit' }, { type: 'debit' }]

function DeFiDetailScreen({ onStake, onUnstake, ...rest }: Props) {
  const [helpVisible, setHelpVisible] = useState(false)

  const renderItem = ({ item }) => <TransactionItem mx={5} my={4} transactionType={item.type} />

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
                    245CAKE (+21)
                  </Text>
                  <Row pl={3} alignCenter>
                    <Image height={5} mr={2} source={profitIcon} width={9} />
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

              <Chart color="textJade" />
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
                <Column alignEnd>
                  <LinkItem
                    text="0.1% unstaking fee until"
                    onPress={() => {
                      setHelpVisible(true)
                    }}
                  />
                  <LinkItem
                    text="2d:20h:8m"
                    onPress={() => {
                      setHelpVisible(true)
                    }}
                  />
                  <LinkItem
                    text="Perfomance Fee 2%"
                    onPress={() => {
                      setHelpVisible(true)
                    }}
                  />
                  <LinkItem
                    text=" SappChat Fee: 1%"
                    onPress={() => {
                      setHelpVisible(true)
                    }}
                  />
                </Column>
              </Row>
            </Row>
          </Column>

          {/* Transaction lists */}
          <Column>
            <Column mx={5}>
              <Text fontSize={16} semiBold>
                Transaction
              </Text>
            </Column>

            <TransactionList />
          </Column>
        </Column>

        <Row mx={5} justifyBetween>
          <DefaultBtn title="+ STAKE" stretch onPress={onStake} />
          <Row mx={3} />
          <DefaultBtn title="- UNSTAKE" stretch onPress={onUnstake} />
        </Row>
      </Column>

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
