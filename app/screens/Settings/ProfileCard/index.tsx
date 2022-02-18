import React from 'react'
import { ViewStyle } from 'react-native'
import { pick } from '@styled-system/props'
import { MarginProps } from 'styled-system'

import { useApp } from 'services/app'

import Utils from 'utils'

import { UserImage } from 'components/blocks'

import { ChevronIcon, Container, Content, Details, Text } from './styles'

type Props = MarginProps & {
  style?: ViewStyle
  onPress: () => void
}

function ProfileCard({ style, onPress, ...restProps }: Props) {
  const { viewer } = useApp()
  const hasStatus = !!viewer?.profile?.statusMessage
  const nickname = Utils.User.getNickname(viewer)

  return (
    <Container {...pick(restProps)} shadow="card" style={style}>
      <Content pl={4} pr={6} onPress={onPress}>
        <UserImage
          image={viewer?.profile?.avatar?.medium?.url}
          label={nickname}
          labelColorString={viewer?.id}
          size={50}
        />

        <Details hasStatus={hasStatus} mx={4}>
          <Text fontSize={2} numberOfLines={1} semiBold>
            {nickname}
          </Text>

          {hasStatus && <Text numberOfLines={1}>{viewer?.profile?.statusMessage}</Text>}
        </Details>

        <ChevronIcon />
      </Content>
    </Container>
  )
}

export default ProfileCard
