import React, { ComponentProps, useCallback } from 'react'
import { pick } from '@styled-system/props'
import { SvgProps } from 'react-native-svg'

import { GradientButton, Icon } from 'components/ui'

import { Container, ContainerProps } from './styles'

type Props = ContainerProps & {
  disabled?: boolean
  icon?: ComponentProps<typeof Icon>['glyph']
  Svg?: SvgProps
  iconSize: number
  onPress?: () => void
}

function FloatingButton({ disabled, icon, iconSize, onPress, Svg, ...rest }: Props) {
  const getIconComponent = useCallback(
    (tintColor) => {
      if (icon) {
        return <Icon glyph={icon} size={iconSize} tintColor={tintColor} />
      }
      if (Svg) {
        return <Svg fill={tintColor} />
      }
      return false
    },
    [Svg, icon, iconSize],
  )

  return (
    <Container {...pick(rest)}>
      <GradientButton
        disabled={disabled}
        icon={({ tintColor }) => getIconComponent(tintColor)}
        onPress={onPress}
      />
    </Container>
  )
}

export default FloatingButton
