import React, { memo } from 'react'
import { pick } from '@styled-system/props'

import CheckmarkIcon from 'assets/images/checkmark.svg'

import { arePropsEqual } from 'services/data'

import Utils from 'utils'

import UserImage from 'components/blocks/UserImage'
import { Column, Text } from 'components/ui'

import { Container, ContainerProps, Indicator } from './styles'

type Props = ContainerProps & {
  item: Api.Contact
  selectable?: boolean
  selected?: boolean
  onPress?: () => void
  onToggleSelection?: () => void
}

function SelectableContactItem({
  item,
  selectable = false,
  selected = false,
  onPress,
  onToggleSelection,
  ...rest
}: Props) {
  const nickname = Utils.User.getNickname(item.user)
  const statusMessage = item.user?.profile?.statusMessage
  const hasStatus = !!statusMessage

  return (
    <Container {...pick(rest)} onPress={selectable ? onToggleSelection : onPress}>
      <Column>
        <UserImage
          image={item.user?.profile?.avatar?.medium?.url}
          label={nickname}
          labelColorString={item.user?.id}
          size={50}
        />

        {selected && (
          <Indicator>
            <CheckmarkIcon fill="textContrast" />
          </Indicator>
        )}
      </Column>

      <Column ml={5} py={5} justifyCenter stretch>
        <Column height="50px" justifyCenter>
          <Text fontSize={2} numberOfLines={1} semiBold>
            {nickname}
          </Text>

          {hasStatus && (
            <Text color="textDescription" mt={1} numberOfLines={1}>
              {statusMessage}
            </Text>
          )}
        </Column>
      </Column>
    </Container>
  )
}

export default memo(
  SelectableContactItem,
  arePropsEqual<Props>(['onPress', 'onToggleSelection']),
)
