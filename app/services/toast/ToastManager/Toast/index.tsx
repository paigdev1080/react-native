import React from 'react'

import Indicator from './Indicator'
import { Container, Details, Message, Title } from './styles'

type Props = {
  error?: boolean
  info?: boolean
  message?: string
  success?: boolean
  title?: string
}

function Toast({ title, message, success, error, info }: Props) {
  const hasTitle = !!title
  const hasMessage = !!message

  return (
    <Container error={error} info={info} success={success}>
      <Indicator error={error} info={info} success={success} />

      <Details>
        {hasTitle && !hasMessage && <Title semiBold>{title}</Title>}
        {hasMessage && (
          <Message hasTitle={hasTitle} medium>
            {message}
          </Message>
        )}
      </Details>
    </Container>
  )
}

Toast.defaultProps = {
  error: undefined,
  info: undefined,
  message: undefined,
  success: undefined,
  title: undefined,
}

export default Toast
