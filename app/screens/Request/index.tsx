import React, { useMemo } from 'react'
import { ScrollView } from 'react-native'
import { useQuery } from '@apollo/client'
import { StackScreenProps } from '@react-navigation/stack'
import { DateTime } from 'luxon'
import numeral from 'numeral'

import requestQuery from 'graphql/queries/request.graphql'

import { COIN_SYMBOLS } from 'constants/values'

import { useApp } from 'services/app'
import { useTransactionValue } from 'services/wallet/value'

import Utils from 'utils'

import { BillCutLine, Button, Column, Row, Text, TransactionStatusImage } from 'components/ui'

import { Item, ScrollViewHeader } from './styles'

type Props = StackScreenProps<Record<string, any | undefined>, string> & {
  onBack?: () => void
}

// TODO: localize
function RequestScreen({ route, onBack }: Props) {
  const { data, loading } = useQuery(requestQuery, {
    variables: { id: route?.params?.requestId },
    skip: !route?.params?.requestId,
  })
  const { viewer } = useApp()

  const request = data?.request as Api.Request
  const transactionValue = useTransactionValue(request?.amount, request?.coin)

  const { title, imageType } = useMemo(() => {
    if (request.state === 'pending') {
      return { title: 'Pending request!', imageType: TransactionStatusImage.Type.Pending }
    }

    if (request.state === 'declined') {
      return { title: 'Request declined!', imageType: TransactionStatusImage.Type.Declined }
    }

    return {
      title: 'Request completed!',
      imageType:
        request.fromUserId === viewer?.id
          ? TransactionStatusImage.Type.SuccessIncoming
          : TransactionStatusImage.Type.SuccessOutgoing,
    }
  }, [request, viewer])

  if (loading) {
    return null
  }

  return (
    <Column px={6} stretch>
      <ScrollView showsVerticalScrollIndicator={false}>
        <ScrollViewHeader />
        <Column backgroundColor="background" pb={8} px={5} alignCenter stretch>
          <TransactionStatusImage mt={7} type={imageType} />
          <Text color="screen.transaction.title" mt={5} width={120} alignCenter semiBold>
            {title}
          </Text>

          <Row mt={6}>
            <Item>
              <Text color="textDescription" medium>
                Request
              </Text>
            </Item>
            <Column stretch>
              <Text numberOfLines={1} medium>
                {Utils.User.getNickname(request?.fromUser)}
              </Text>
              {!!request?.toAddress && (
                <Text color="textNeutral" ellipsizeMode="head" mt={2} numberOfLines={1}>
                  {request.fromAddress}
                </Text>
              )}
            </Column>
          </Row>

          <Row mt={6}>
            <Item>
              <Text color="textDescription" medium>
                From
              </Text>
            </Item>
            <Column stretch>
              <Text numberOfLines={1} medium>
                {Utils.User.getNickname(request?.toUser)}
              </Text>
              {!!request?.toAddress && (
                <Text color="textNeutral" ellipsizeMode="head" mt={2} numberOfLines={1}>
                  {request.toAddress}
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
              <Text color="textSuccess" numberOfLines={1} semiBold>
                {numeral(request?.amount).format('0,0.00[000000]')} {COIN_SYMBOLS[request?.coin]}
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
                {DateTime.fromISO(request?.createdAt).toLocaleString(DateTime.DATETIME_SHORT)}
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

RequestScreen.defaultProps = {
  onBack: undefined,
}

export default RequestScreen
