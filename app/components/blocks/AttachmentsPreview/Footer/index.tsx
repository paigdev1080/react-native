import React from 'react'
import { pick } from '@styled-system/props'

import { Text } from 'components/ui'

import { Container, ContainerProps } from './styles'

type Props = ContainerProps & {
  count?: number
  size?: number
  onPress?: () => void
}

function AttachmentPreviewFooter({ count, size, onPress, ...rest }: Props) {
  return (
    <Container {...pick(rest)} size={size} onPress={onPress}>
      <Text color="genericControlSecondary" semiBold>
        {count}+
      </Text>
    </Container>
  )
}

AttachmentPreviewFooter.defaultProps = {
  count: undefined,
  size: 60,
}

export default AttachmentPreviewFooter
