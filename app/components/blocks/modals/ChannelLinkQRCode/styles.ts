import { StyleSheet } from 'react-native'
import { themeGet } from '@styled-system/theme-get'
import styled from 'styled-components/native'
import { margin, MarginProps, padding, PaddingProps } from 'styled-system'

const Styles = StyleSheet.create({
  modal: {
    justifyContent: 'flex-end',
    margin: 0,
  },
})

export const Content = styled.View<PaddingProps>`
  align-items: center;
  width: 100%;
  background-color: ${themeGet('colors.primary')};
  border-top-left-radius: ${themeGet('space.4')}px;
  border-top-right-radius: ${themeGet('space.4')}px;

  ${padding}
`

const Button = styled.TouchableOpacity.attrs({
  activeOpacity: 0.7,
})<MarginProps>`
  flex-direction: row;
  align-items: center;
  justify-content: center;
  height: 56px;
  width: 100%;
  border-radius: ${themeGet('space.2')}px;

  ${margin}
`

export const ActionButton = styled(Button)`
  background-color: ${themeGet('colors.accent')};
`

export const CancelButton = styled(Button)`
  background-color: ${themeGet('colors.backgroundSecondary')};
`

export default Styles
