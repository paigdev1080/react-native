import React from 'react'

import { Column, Text } from 'components/ui'

type Props = {
  children: React.ReactNode
  title: string
}

function Story({ title, children }: Props) {
  return (
    <Column backgroundColor="storybookStoryBackground">
      <Text fontSize={2} my={4} alignCenter>
        {title}
      </Text>

      <Column>{children}</Column>
    </Column>
  )
}

export default Story
