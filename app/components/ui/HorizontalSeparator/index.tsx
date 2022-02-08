import React from 'react'
import { pick } from '@styled-system/props'

import { Props as ViewProps, Row } from 'components/ui/View'

import { Line, Title } from './styles'

type Props = ViewProps & {
  title?: string
}

function HorizontalSeparator({ title, ...restProps }: Props) {
  return (
    <Row {...pick(restProps)} alignCenter>
      <Line />
      {title ? <Title mx={3}>{title}</Title> : null}
      <Line />
    </Row>
  )
}

HorizontalSeparator.defaultProps = {
  title: undefined,
}

export default HorizontalSeparator
