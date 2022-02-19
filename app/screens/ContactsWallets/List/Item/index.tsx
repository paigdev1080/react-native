import React, { useMemo } from 'react'

import Utils from 'utils'

import { UserImage } from 'components/blocks'
import { Column, Text } from 'components/ui'

import { Container } from './styles'

type Props = {
  contact: Api.Contact
  coin?: App.Coin
  onPress?: () => void
}

function ContactsWalletsScreenListItem({ contact, coin, onPress }: Props) {
  const data = useMemo(
    () => ({
      nickname: Utils.User.getNickname(contact.user),
      walletAddress: Utils.User.getWallet(contact.user, coin)?.address,
    }),
    [contact, coin],
  )

  return (
    <Container px={5} onPress={onPress}>
      <UserImage
        image={contact.user?.profile?.avatar?.medium?.url}
        label={data.nickname}
        labelColorString={contact.user?.id}
        size={50}
      />

      <Column ml={4} stretch>
        <Text fontSize={2} numberOfLines={1} semiBold>
          {data.nickname}
        </Text>
        {!!data.walletAddress && (
          <Text color="textDescription" ellipsizeMode="head" mr={10} mt={2} numberOfLines={1}>
            {data.walletAddress}
          </Text>
        )}
      </Column>
    </Container>
  )
}

ContactsWalletsScreenListItem.defaultProps = {
  coin: undefined,
  onPress: undefined,
}

export default ContactsWalletsScreenListItem
