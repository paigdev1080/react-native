import React, { ComponentProps, memo } from 'react'
import { pick } from '@styled-system/props'

import Utils from 'utils'

import UserImage from 'components/blocks/UserImage'
import { Column, Row } from 'components/new/ui'

import Content from './Content'
import { Bubble } from './styles'

type Props = ComponentProps<typeof Row> & {
  sameUser?: boolean
  showAvatar?: boolean
  item: Api.ChatMessage
}

function UserMessageItem({ item, incoming = false, sameUser = false, ...rest }: Props) {
  const nickname = item.user ? Utils.User.getNickname(item.user) : ''

  return (
    <Row {...pick(rest)} alignEnd>
      {incoming && (
        <Column invisible={sameUser}>
          <UserImage
            image={item.user?.profile?.avatar?.medium?.url}
            label={nickname}
            labelColorString={item.userId}
            mr={3}
            size={32}
          />
        </Column>
      )}

      <Column alignEnd={!incoming} alignStart={incoming} stretch>
        <Bubble incoming={incoming} p={3}>
          {!!item.content && (
            <Content incoming={incoming} onURLPress={console.log}>
              {item.content}
            </Content>
          )}
        </Bubble>
      </Column>
    </Row>
  )
}

export default memo(UserMessageItem)
