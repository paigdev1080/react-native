import React, { ComponentProps } from 'react'
import { pick } from '@styled-system/props'

import { GradientButton } from 'components/ui'

import { Container, ContainerProps } from './styles'

type Props = ContainerProps & {
  disabled?: boolean
  icon?: ComponentProps<typeof GradientButton>['icon']
  onPress?: () => void
}

function FloatingButton({ disabled, icon, onPress, ...rest }: Props) {
  return (
    <Container {...pick(rest)}>
      <GradientButton disabled={disabled} icon={icon} onPress={onPress} />
    </Container>
  )
}

export default FloatingButton
