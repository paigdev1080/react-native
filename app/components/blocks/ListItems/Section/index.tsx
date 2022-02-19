import React, { ComponentProps } from 'react'
import { pick } from '@styled-system/props'

import { Column, Text } from 'components/ui'

type Props = ComponentProps<typeof Column> & {
  title: string
}

function SectionItem({ title, ...rest }: Props) {
  return (
    <Column {...pick(rest)} backgroundColor="list.section.container.bg" height="30px" justifyCenter>
      <Text color="list.section.text.color" numberOfLines={1} semiBold>
        {title}
      </Text>
    </Column>
  )
}

export default SectionItem
