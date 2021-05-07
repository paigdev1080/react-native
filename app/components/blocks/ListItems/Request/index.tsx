import React, { useMemo } from 'react'
import { PixelRatio } from 'react-native'
import { DateTime } from 'luxon'
import numeral from 'numeral'
import { WidthProps } from 'styled-system'

import { COIN_SYMBOLS } from 'constants/values'

import { useApp } from 'services/app'

import Utils from 'utils'

import { UserImage } from 'components/blocks'
import { Column, Row, Text } from 'components/ui'

import { Container } from './styles'

type Props = WidthProps & {
  request: Api.Request
  onPress?: () => void
}

const SYMBOL_PADDING_BOTTOM = `${PixelRatio.roundToNearestPixel(1.5)}px`

function RequestListItem({ request, onPress }: Props) {
  const { viewer } = useApp()

  const { address, nickname } = useMemo(() => {
    const incoming = request.toUserId === viewer?.id
    const internalUser = incoming ? request.fromUser : request.toUser
    const internalNickname = Utils.User.getNickname(internalUser)

    return {
      address: incoming ? request.fromAddress : request.toAddress,
      nickname: internalNickname,
      user: internalUser,
    }
  }, [request, viewer])

  return (
    <Container px={5} onPress={onPress}>
      <UserImage
        image={internalUser?.profile?.avatar?.medium?.url}
        label={nickname}
        labelColorString={internalUser?.id}
        size={50}
      />
      <Column ml={4} stretch>
        <Text fontSize={2} numberOfLines={1} medium>
          {nickname}
        </Text>
        {!!address && (
          <Text color="textDescription" ellipsizeMode="head" mt={1} numberOfLines={1}>
            {address}
          </Text>
        )}
      </Column>
      <Column ml={3} alignEnd justifyCenter noShrink>
        <Row alignEnd>
          <Text color="textSuccess" fontSize={2} numberOfLines={1} semiBold>
            {numeral(request.amount).format('0,0.00[00000000]')}
          </Text>
          <Text
            color="textSuccess"
            fontSize={0}
            ml={1}
            numberOfLines={1}
            pb={SYMBOL_PADDING_BOTTOM}
          >
            {COIN_SYMBOLS[request.coin]}
          </Text>
        </Row>
        <Text color="textDescription" mt={1} numberOfLines={1}>
          {DateTime.fromISO(request.createdAt).toLocaleString(DateTime.DATETIME_SHORT)}
        </Text>
      </Column>
    </Container>
  )
}

RequestListItem.defaultProps = {
  onPress: undefined,
}

export default RequestListItem
