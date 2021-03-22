import React from 'react'
import { MarginProps } from 'styled-system'

import FieldError from 'components/ui/FieldError'
import { Column } from 'components/ui/View'

type Props = MarginProps & {
  error?: string
  errorHidden?: boolean
}

const FieldBottom = ({ error, errorHidden, ...restProps }: Props) => {
  let content: JSX.Element | null = null

  if (error && !errorHidden) {
    content = <FieldError {...{ error }} />
  }

  if (!content) return null

  return <Column {...restProps}>{content}</Column>
}

FieldBottom.defaultProps = {
  error: undefined,
  errorHidden: undefined,
}

export default FieldBottom
