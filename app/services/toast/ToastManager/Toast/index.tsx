import React from 'react'

import { Container, Details, Indicator, IndicatorContainer, Message, Title } from './styles'

type Props = {
  error?: boolean
  info?: boolean
  message?: string
  success?: boolean
  title?: string
}

const Toast = ({ title, message, success, error, info }: Props) => {
  const hasTitle = !!title
  const hasMessage = !!message

  return (
    <Container>
      <IndicatorContainer>
        <Indicator error={error} info={info} success={success} />
      </IndicatorContainer>

      <Details>
        {hasTitle && <Title semiBold>{title}</Title>}
        {hasMessage && <Message hasTitle={hasTitle}>{message}</Message>}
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
