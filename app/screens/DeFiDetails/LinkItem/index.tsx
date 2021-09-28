import React from 'react'

import { Column, DashedLine, Text } from 'components/ui'

import { Link } from './styles'

type Props = {
  text: string
  onPress?: () => void
}

function LinkItem({ text, onPress }: Props) {
  return (
    <Link onPress={onPress}>
      <Column mb={3}>
        <Text color="textSuccess" fontSize={0}>
          {text}
        </Text>
        <Column mb={1.1} />
        <DashedLine color="textSuccess" />
      </Column>
    </Link>
  )
}

export default LinkItem
