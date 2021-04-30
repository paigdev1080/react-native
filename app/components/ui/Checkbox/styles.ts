import { TouchableOpacity } from 'react-native-gesture-handler'
import styled, { css } from 'styled-components/native'
import { styleFn } from 'styled-system'

import { checkmarkIcon } from 'assets/images'

import { mapToTheme, ThemeProps } from 'services/theme'

import Icon from '../Icon'

export const Container = styled(TouchableOpacity).attrs({
  activeOpacity: 0.7,
})`
  flex-direction: row;
  align-items: center;
`

const contentCheckedCss: styleFn = ({ checked }) =>
  checked &&
  css`
    border-color: ${mapToTheme('components.checkbox.content.checked.borderColor')};
    background-color: ${mapToTheme('components.checkbox.content.checked.bg')};
  `

type ContentProps = ThemeProps & {
  checked: boolean
}

export const Content = styled.View<ContentProps>`
  width: 16px;
  aspect-ratio: 1;
  align-items: center;
  justify-content: center;
  border-width: 1px;
  border-color: ${mapToTheme('components.checkbox.content.borderColor')};
  border-radius: 2px;

  ${contentCheckedCss}
`

type CheckmarkProps = ThemeProps & {
  checked: boolean
}

const checkmarkTintColor = (props: CheckmarkProps) => {
  if (props.checked) {
    return mapToTheme('components.checkbox.checkmark.checked.tintColor')(props)
  }

  return null
}

export const Checkmark = styled(Icon).attrs((props: CheckmarkProps) => ({
  glyph: checkmarkIcon,
  tintColor: checkmarkTintColor(props),
}))<CheckmarkProps>`
  width: 12px;
  height: 8px;
`
