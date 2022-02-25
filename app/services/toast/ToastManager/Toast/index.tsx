import React from 'react'

import { Column } from 'components/ui'

import Indicator from './Indicator'
import { Container, Message, Title } from './styles'

type Props = {
  error?: boolean
  message?: string
  success?: boolean
  title?: string
  warning?: boolean
}

function Toast({ title, message, success, error, warning }: Props) {
  const hasTitle = !!title
  const hasMessage = !!message

  return (
    <Container error={error} success={success} warning={warning}>
      <Indicator error={error} success={success} warning={warning} />
      <Column ml={3} stretch>
        {hasTitle && (
          <Title mb={1} semiBold>
            {title}
          </Title>
        )}
        {hasMessage && <Message medium>{message}</Message>}
      </Column>
    </Container>
  )
}

Toast.defaultProps = {
  error: undefined,
  message: undefined,
  success: undefined,
  title: undefined,
  warning: undefined,
}

export default Toast
