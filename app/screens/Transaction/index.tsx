import React from 'react'
import { ScrollView } from 'react-native'
import { useQuery } from '@apollo/client'
import { StackScreenProps } from '@react-navigation/stack'
import { DateTime } from 'luxon'
import numeral from 'numeral'

import transactionQuery from 'graphql/queries/transaction.graphql'

import { COIN_SYMBOLS } from 'constants/values'

import { useTransactionValue } from 'services/wallet/value'

import Utils from 'utils'

import { BillCutLine, Button, Column, Row, Text, TransactionStatusImage } from 'components/ui'

import { Item, ScrollViewHeader } from './styles'

type Props = StackScreenProps<Record<string, any | undefined>, string> & {
  onBack?: () => void
}

// TODO: localize
function TransactionScreen({ route, onBack }: Props) {
  const { data, loading } = useQuery(transactionQuery, {
    variables: { id: route?.params?.transactionId },
    skip: !route?.params?.transactionId,
  })
  const transaction = data?.transaction as Api.Transaction
  const transactionValue = useTransactionValue(transaction?.amount, transaction?.coin)

  if (loading) {
    return null
  }

  return (
    <Column px={6} stretch>
      <ScrollView showsVerticalScrollIndicator={false}>
        <ScrollViewHeader />
        <Column backgroundColor="background" pb={8} px={5} alignCenter stretch>
          <TransactionStatusImage mt={7} />
          <Text color="screen.transaction.title" mt={5} width={120} alignCenter semiBold>
            Sent crypto successfully!
          </Text>

          <Row mt={6}>
            <Item>
              <Text color="textDescription" medium>
                From
              </Text>
            </Item>
            <Column stretch>
              <Text numberOfLines={1} medium>
                {Utils.User.getNickname(transaction?.fromUser)}
              </Text>
              {!!transaction?.fromAddress && (
                <Text color="textNeutral" ellipsizeMode="head" mt={2} numberOfLines={1}>
                  {transaction.fromAddress}
                </Text>
              )}
            </Column>
          </Row>

          <Row mt={6}>
            <Item>
              <Text color="textDescription" medium>
                To
              </Text>
            </Item>
            <Column stretch>
              <Text numberOfLines={1} medium>
                {Utils.User.getNickname(transaction?.toUser)}
              </Text>
              {!!transaction?.toAddress && (
                <Text color="textNeutral" ellipsizeMode="head" mt={2} numberOfLines={1}>
                  {transaction.toAddress}
                </Text>
              )}
            </Column>
          </Row>

          <Row mt={6}>
            <Item>
              <Text color="textDescription" medium>
                Amount
              </Text>
            </Item>
            <Column stretch>
              <Text color="textSuccess" numberOfLines={1} medium semiBold>
                {numeral(transaction?.amount).format('0.00[000000]')}{' '}
                {COIN_SYMBOLS[transaction?.coin]}
              </Text>
              {!!transactionValue && (
                <Text color="textDescription" mt={2} numberOfLines={1}>
                  ~{numeral(transactionValue).format('0,0.00')} USD
                </Text>
              )}
            </Column>
          </Row>

          <Row mt={6}>
            <Item>
              <Text color="textDescription" medium>
                Time
              </Text>
            </Item>
            <Column stretch>
              <Text numberOfLines={1} medium>
                {DateTime.fromISO(transaction?.createdAt).toLocaleString(DateTime.DATETIME_SHORT)}
              </Text>
            </Column>
          </Row>
        </Column>
        <BillCutLine />
        <Column height={48} />
      </ScrollView>
      <Button title="BACK HOME" onPress={onBack} />
    </Column>
  )
}

TransactionScreen.defaultProps = {
  onBack: undefined,
}

export default TransactionScreen
