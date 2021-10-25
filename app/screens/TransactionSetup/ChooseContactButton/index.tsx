import React, { useMemo } from 'react'

import { personSecondaryIcon } from 'assets/images'

import Utils from 'utils'

import { UserImage } from 'components/blocks'
import { Column, Icon, Row, Text } from 'components/ui'

import { ChevronIcon, Container } from './styles'

type Props = {
  coin?: App.Coin
  contact?: Api.Contact
  disabled?: boolean
  title?: string
  onPress?: () => void
}

function TransactionSetupScreenChooseContactButton({
  coin,
  contact,
  disabled,
  title,
  onPress,
}: Props) {
  const data = useMemo(
    () => ({
      nickname: Utils.User.getNickname(contact?.user),
      walletAddress: Utils.User.getWallet(contact?.user, coin)?.address,
    }),
    [coin, contact],
  )

  return (
    <Container disabled={disabled} onPress={onPress}>
      <Row alignCenter stretch>
        {contact ? (
          <>
            <UserImage
              image={contact?.user?.profile?.avatar?.medium?.url}
              label={data.nickname}
              labelColorString={contact?.user?.id}
              size={32}
            />
            <Column ml={3} stretch>
              <Text fontSize={2} numberOfLines={1} semiBold>
                {data.nickname}
              </Text>
              {data.walletAddress && (
                <Text color="textDescription" ellipsizeMode="head" mr={10} numberOfLines={1}>
                  {data.walletAddress}
                </Text>
              )}
            </Column>
          </>
        ) : (
          <>
            <Icon glyph={personSecondaryIcon} size={21} />
            {!!title && <Text ml={5}>{title}</Text>}
          </>
        )}
      </Row>

      <ChevronIcon />
    </Container>
  )
}

TransactionSetupScreenChooseContactButton.defaultProps = {
  coin: undefined,
  contact: undefined,
  disabled: false,
  title: undefined,
  onPress: undefined,
}

export default TransactionSetupScreenChooseContactButton
