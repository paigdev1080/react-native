import { TextInputProps } from 'react-native'
import LinearGradient, { LinearGradientProps } from 'react-native-linear-gradient'
import styled from 'styled-components/native'
import { padding, PaddingProps } from 'styled-system'

import { arrowRightIcon } from 'assets/images'

import { getColor, getSpace, styles } from 'services/theme'

import { Icon } from 'components/ui'

const ACTION_BUTTON_ICON_WRAPPER_SIZE = 33

export const Container = styled.View`
  width: 100%;
  background-color: ${getColor('background')};
  border-top-color: ${getColor('borderDefault')};
  border-top-width: 1px;
`

export const TextInput = styled.TextInput.attrs({
  multiline: true,
})<TextInputProps>`
  flex: 1;
  min-height: 33px;
  padding: ${getSpace(3)}px ${getSpace(5)}px;
  border-radius: ${getSpace(3)}px;
  background-color: ${getColor('chat.control.textInput.background')};

  ${styles.fontFamily()}
`

export const ActionButton = styled.TouchableOpacity.attrs({
  activeOpacity: 0.7,
})<PaddingProps>`
  align-items: flex-end;
  width: 64px;

  ${padding}
`

export const ActionButtonIconWrapper = styled(LinearGradient).attrs(
  (props) =>
    ({
      colors: [getColor('genericPrimary')(props), getColor('genericPrimaryDark')(props)],
      useAngle: true,
      angle: 315,
      angleCenter: { x: 0.5, y: 0.5 },
    } as LinearGradientProps),
)`
  align-items: center;
  justify-content: center;
  width: ${ACTION_BUTTON_ICON_WRAPPER_SIZE}px;
  height: ${ACTION_BUTTON_ICON_WRAPPER_SIZE}px;
  border-radius: ${getSpace(3)}px;

  background-color: red;
`
export const SendIcon = styled(Icon).attrs({
  glyph: arrowRightIcon,
  size: 14,
})``
