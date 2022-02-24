import React, { ComponentProps, memo } from 'react'
import { pick } from '@styled-system/props'

import { arePropsEqual } from 'services/data'

import Utils from 'utils'

import UserImage from 'components/blocks/UserImage'
import { Column, Row } from 'components/new/ui'
import { Text } from 'components/ui'

import Content from './Content'
import { Bubble } from './styles'

type Props = ComponentProps<typeof Row> & {
  sameUser?: boolean
  showAvatar?: boolean
  item: Api.ChatMessage
  onURLPresent?: (url: string) => void
}

function UserMessageItem({
  item,
  incoming = false,
  sameUser = false,
  extended = false,
  onURLPresent,
  ...rest
}: Props) {
  const nickname = item.user ? Utils.User.getNickname(item.user) : ''

  return (
    <Row {...pick(rest)}>
      {incoming && extended && (
        <Column invisible={sameUser} justifyEnd>
          <UserImage
            image={item.user?.profile?.avatar?.medium?.url}
            label={nickname}
            labelColorString={item.userId}
            mr={2}
            size={33}
          />
        </Column>
      )}

      <Column alignEnd={!incoming} alignStart={incoming} stretch>
        <Bubble incoming={incoming} p={3}>
          {incoming && extended && (
            <Text color="accent" fontSize={0} mb={2} medium>
              {nickname}
            </Text>
          )}

          {!!item.content && (
            <Content incoming={incoming} onURLPress={onURLPresent}>
              {item.content}
            </Content>
          )}
        </Bubble>
      </Column>
    </Row>
  )
}

export default memo(UserMessageItem, arePropsEqual<Props>(['onURLPresent']))
