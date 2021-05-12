import React, { memo } from 'react'
import { DateTime } from 'luxon'

import { Container, Content, Date, Line } from './styles'

type Props = {
  date: string
}

function DateSeparatorItem({ date }: Props) {
  return (
    <Container py={5}>
      <Line />

      <Content px={3}>
        <Date numberOfLines={1}>{DateTime.fromISO(date).toRelativeCalendar()}</Date>
      </Content>

      <Line />
    </Container>
  )
}

export default memo(DateSeparatorItem)
