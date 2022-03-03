import { themeGet } from '@styled-system/theme-get'
import styled, { css } from 'styled-components/native'
import { margin, MarginProps, styleFn } from 'styled-system'

type ActionButtonProps = MarginProps & {
  disabled?: boolean
}

export const TextInputContainer = styled.View`
  flex-direction: row;
  align-items: center;
  height: 56px;
  padding: 0 ${themeGet('space.5')}px;
  background-color: ${themeGet('colors.overlay')};
  border-radius: ${themeGet('space.2')}px;
`

export const TextInput = styled.TextInput.attrs((props) => ({
  placeholderTextColor: themeGet('textClue')(props),
}))<MarginProps>`
  color: ${themeGet('colors.text')};

  ${margin}
`

const actionButtonDisabledCss: styleFn = ({ disabled }: ActionButtonProps) =>
  disabled &&
  css`
    background-color: ${themeGet('colors.accentLight')};
  `

export const ActionButton = styled.TouchableOpacity.attrs({
  activeOpacity: 0.75,
})<ActionButtonProps>`
  flex-direction: row;
  align-items: center;
  justify-content: center;
  height: 56px;
  background-color: ${themeGet('colors.accent')};
  border-radius: ${themeGet('space.2')}px;

  ${margin}
  ${actionButtonDisabledCss}
`
