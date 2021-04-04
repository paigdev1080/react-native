import React from 'react'

import noop from 'lodash/noop'

import Utils from 'utils'

import UserImage from 'components/blocks/UserImage'
import { Column, Dot, Row, Text } from 'components/ui'

import { Container, USER_IMAGE_SIZE } from './styles'

type Props = {
  user?: any
  onPress?: () => void
}

// TODO: not exactly correct right container padding for name/dot row when the name is long
function ChatListItem({ user, onPress }: Props) {
  return (
    <Container onPress={onPress}>
      <UserImage
        image={user?.profile?.avatar?.medium}
        label={Utils.User.formatFullName(user)}
        labelColorString={user?.id}
        size={USER_IMAGE_SIZE}
      />
      <Column ml={4} stretch>
        <Row alignCenter>
          <Text fontSize={2} lineHeight={22} numberOfLines={1} bold>
            {Utils.User.formatFullName(user)}
          </Text>
          {user?.online && <Dot color="chat.list.item.onlineStatus" ml={2} />}
        </Row>
        <Text lineHeight={22} mt={2} numberOfLines={1}>
          Hey how is the app?
        </Text>
      </Column>
    </Container>
  )
}

ChatListItem.defaultProps = {
  user: undefined,
  onPress: noop,
}

export default ChatListItem
