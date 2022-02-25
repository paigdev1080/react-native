import React from 'react'
import { pick } from '@styled-system/props'

import ChevronRightIcon from 'assets/images/icons/chevronRight.svg'

import { useApp } from 'services/app'

import Utils from 'utils'

import { UserImage } from 'components/blocks'
import { Column, Text } from 'components/ui'

import { Container, ContainerProps, IMAGE_SIZE } from './styles'

type Props = ContainerProps & {
  onPress?: () => void
}

function ProfileCard({ onPress, ...rest }: Props) {
  const { viewer } = useApp()
  const nickname = Utils.User.getNickname(viewer)

  return (
    <Container {...pick(rest)} onPress={onPress}>
      <UserImage
        image={viewer?.profile?.avatar?.medium?.url}
        label={nickname}
        labelColorString={viewer?.id}
        size={IMAGE_SIZE}
      />

      <Column ml={4} justifyCenter stretch>
        <Text fontSize={2} numberOfLines={1} semiBold>
          {nickname}
        </Text>
        {!!viewer?.profile?.statusMessage && (
          <Text mt={2} numberOfLines={2}>
            {viewer.profile.statusMessage}
          </Text>
        )}
      </Column>
      <Column height={IMAGE_SIZE} ml={4} justifyCenter>
        <ChevronRightIcon fill="text" />
      </Column>
    </Container>
  )
}

export default ProfileCard
