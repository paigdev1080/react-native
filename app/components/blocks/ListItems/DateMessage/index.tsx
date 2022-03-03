import React, { ComponentProps, memo } from 'react'
import { pick } from '@styled-system/props'
import { DateTime } from 'luxon'

import { Column, Row } from 'components/new/ui'
import { Text } from 'components/ui'

import { LineContainer } from './styles'

type Props = ComponentProps<typeof Row> & {
  item: string
}

function DateMessageItem({ item, ...rest }: Props) {
  return (
    <Row {...pick(rest)} justifyCenter>
      <LineContainer>
        <Column backgroundColor="divider" height="1px" />
      </LineContainer>

      <Column backgroundColor="primary" borderRadius={2} height="24px" px={3} justifyCenter>
        <Text color="textSecondary" alignCenter>
          {DateTime.fromISO(item).toRelativeCalendar()}
        </Text>
      </Column>
    </Row>
  )
}

export default memo(DateMessageItem)
