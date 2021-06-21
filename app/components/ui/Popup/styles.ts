import { StyleSheet } from 'react-native'
import styled, { css } from 'styled-components/native'
import { padding, width } from 'styled-system'

import { getColor, getSpace } from 'services/theme'

export const styles = StyleSheet.create({
  modal: {
    alignItems: 'center',
    justifyContent: 'center',
    margin: 0,
  },
})

const contentFullSizeCss = ({ fullSize }) =>
  fullSize &&
  css`
    width: 100%;
    height: 100%;
    border-radius: 0;
  `

export const Content = styled.View`
  align-items: center;
  justify-content: center;
  background-color: ${getColor('background')};
  border-radius: ${getSpace(3)}px;

  ${padding}
  ${width}
  ${contentFullSizeCss}
`

export const Backdrop = styled.Pressable`
  flex: 1;
  background-color: ${getColor('backgroundOverlay')};
  opacity: 0.3;
`
