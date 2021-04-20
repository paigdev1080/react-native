import React, { useMemo } from 'react'

import noop from 'lodash/noop'

import { useApp } from 'services/app'

import UserImage from 'components/blocks/UserImage'
import { Column, Dot, Row, Text } from 'components/ui'

import { Container, USER_IMAGE_SIZE } from './styles'

import { participantId, users } from '../demoutils'

type Props = {
  channel?: any
  onPress?: () => void
}

// TODO: not exactly correct right container padding for name/dot row when the name is long
function ChatListItem({ channel, onPress }: Props) {
  const { viewer } = useApp()
  const user = useMemo(() => {
    const id = participantId(channel, viewer)
    return {
      id,
      login: users[id],
    }
  }, [channel, viewer])

  return (
    <Container onPress={onPress}>
      <UserImage label={user.login} labelColorString={user.id} size={USER_IMAGE_SIZE} />
      <Column ml={4} stretch>
        <Row alignCenter>
          <Text fontSize={2} lineHeight={22} numberOfLines={1} bold>
            {user.login}
          </Text>
        </Row>
        <Text lineHeight={22} mt={2} numberOfLines={1} />
      </Column>
    </Container>
  )
}

ChatListItem.defaultProps = {
  channel: undefined,
  onPress: noop,
}

export default ChatListItem
