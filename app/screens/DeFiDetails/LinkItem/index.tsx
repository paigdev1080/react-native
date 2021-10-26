import React from 'react'
import { pick } from '@styled-system/props'

import { Column, DashedLine, Text } from 'components/ui'

import { Link, LinkProps } from './styles'

type Props = LinkProps & {
  text: string
  onPress?: () => void
}

function LinkItem({ text, onPress, ...rest }: Props) {
  return (
    <Link {...pick(rest)} onPress={onPress}>
      <Column>
        <Text color="textSuccess" fontSize={0}>
          {text}
        </Text>
        <DashedLine color="textSuccess" mt={1} />
      </Column>
    </Link>
  )
}

export default LinkItem
