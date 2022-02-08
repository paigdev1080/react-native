import React from 'react'
import { StyleProp, ViewStyle } from 'react-native'
import { pick } from '@styled-system/props'

import Text from 'components/ui/Text'

import { Container, ContainerProps, IconContainer } from './styles'

type Props = ContainerProps & {
  disabled?: boolean
  icon?: () => JSX.Element
  title: string
  style?: StyleProp<ViewStyle>
  onPress?: () => void
}

function SocialButton({ disabled, icon, style, title, onPress, ...restProps }: Props) {
  return (
    <Container {...pick(restProps)} disabled={disabled} style={style} onPress={onPress}>
      {icon && <IconContainer>{icon()}</IconContainer>}

      <Text color="socialButtonTitle" light>
        {title}
      </Text>
    </Container>
  )
}

SocialButton.defaultProps = {
  disabled: undefined,
  icon: undefined,
  style: undefined,
  onPress: undefined,
}

export default SocialButton
