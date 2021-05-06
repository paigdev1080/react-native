import React from 'react'
import { ViewStyle } from 'react-native'
import { pick } from '@styled-system/props'
import { MarginProps } from 'styled-system'

import { useApp } from 'services/app'

import Utils from 'utils'

import { UserImage } from 'components/blocks'

import { ChevronIcon, Container, Details, Text } from './styles'

type Props = MarginProps & {
  style?: ViewStyle
}

function ProfileCard({ style, ...restProps }: Props) {
  const { viewer } = useApp()
  const hasStatus = !!viewer?.profile?.statusMessage
  const nickname = Utils.User.getNickname(viewer)

  return (
    <Container {...pick(restProps)} pl={4} pr={6} shadow="card" style={style}>
      <UserImage label={nickname} labelColorString={viewer?.id} size={50} />

      <Details hasStatus={hasStatus} mx={4}>
        <Text fontSize={2} numberOfLines={1} bold>
          {nickname}
        </Text>

        {hasStatus && <Text numberOfLines={1}>{viewer?.profile?.statusMessage}</Text>}
      </Details>

      <ChevronIcon />
    </Container>
  )
}

export default ProfileCard
