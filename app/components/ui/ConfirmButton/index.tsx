import React from 'react'

import { Text } from 'components/ui'

import { Button } from './styles'

const HEIGHT = 32

// TODO: get rid of raw rest spread. replace with `pick` instead
function ConfirmButton({ title, color, ...rest }) {
  return (
    <Button {...rest} height={HEIGHT}>
      <Text color={color}>{title}</Text>
    </Button>
  )
}

ConfirmButton.Height = HEIGHT

export default ConfirmButton
