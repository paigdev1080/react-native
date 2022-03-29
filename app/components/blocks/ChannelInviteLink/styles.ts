import { themeGet } from '@styled-system/theme-get'
import styled from 'styled-components/native'
import { margin, MarginProps } from 'styled-system'

type ContentProps = MarginProps
type ButtonContainerProps = MarginProps

export const Content = styled.View<ContentProps>`
  flex-direction: row;
  align-items: center;
  justify-content: space-between;
  min-height: 56px;
  padding: ${themeGet('space.5')}px ${themeGet('space.4')}px;
  background-color: ${themeGet('colors.overlay')};
  border-radius: ${themeGet('space.2')}px;

  ${margin}
`

export const ButtonContainer = styled.TouchableOpacity<ButtonContainerProps>`
  flex: 1;
  align-items: center;
  justify-content: center;
  flex-direction: row;
  height: 40px;
  background-color: ${themeGet('colors.accent')};
  border-radius: ${themeGet('space.2')}px;

  ${margin}
`

export const ActionButton = styled.TouchableOpacity.attrs({
  hitSlop: { left: 12, right: 12 },
})`
  flex-direction: row;
  align-items: center;
  justify-content: center;
  width: 20px;
  height: 100%;
`
