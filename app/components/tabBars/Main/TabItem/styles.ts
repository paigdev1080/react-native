import { TouchableWithoutFeedback } from 'react-native-gesture-handler'
import styled, { css } from 'styled-components/native'
import { styleFn } from 'styled-system'

import { getColor, getSpace } from 'services/theme'

import { Icon as IconUI, Text } from 'components/ui'

type ContainerProps = {
  onPress: () => void
  onLongPress: () => void
}

export const Container = styled(TouchableWithoutFeedback).attrs({
  containerStyle: {
    flex: 1,
    justifyContent: 'flex-end',
  },
})<ContainerProps>`
  align-items: center;
  margin-horizontal: ${getSpace(3)}px;
  margin-bottom: ${getSpace(2)}px;
`

type IconProps = {
  focused: boolean
}

export const Icon = styled(IconUI).attrs((props: IconProps) => ({
  tintColor: props.focused
    ? getColor('genericPrimaryActive')(props)
    : getColor('genericPrimary')(props),
}))<IconProps>``

const labelFocusedCss: styleFn = ({ focused }) =>
  focused &&
  css`
    color: ${getColor('genericPrimaryActive')};
  `

type LabelProps = {
  focused: boolean
}

export const Label = styled(Text).attrs({
  numberOfLines: 1,
  fontSize: 0,
})<LabelProps>`
  color: ${getColor('genericPrimary')};

  ${labelFocusedCss}
`
