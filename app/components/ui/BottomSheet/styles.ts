import { TouchableOpacity } from 'react-native-gesture-handler'
import styled, { css } from 'styled-components/native'
import { margin, MarginProps, styleFn } from 'styled-system'

import { getColor, getSpace } from 'services/theme'

export const Header = styled.View`
  flex-direction: row;
  align-items: center;
  justify-content: flex-end;
  height: 66px;
  padding: 0 ${getSpace(6)}px;
`

const backgroundBorderRadius: styleFn = ({ borderRadius, theme }) =>
  borderRadius &&
  css`
    border-top-left-radius: ${getSpace(borderRadius)({ theme }) || borderRadius}px;
    border-top-right-radius: ${getSpace(borderRadius)({ theme }) || borderRadius}px;
  `

export const Background = styled.View<{ borderRadius?: string | number }>`
  background-color: ${getColor('background')};
  border-top-left-radius: 12px;
  border-top-right-radius: 12px;

  ${backgroundBorderRadius}
`

export const ContentHolder = styled.View`
  opacity: 0;
  position: absolute;
  top: -99999px;
`

type CloseContainerProps = MarginProps

export const CloseContainer = styled(TouchableOpacity).attrs((props) => ({
  activeOpacity: 0.7,
  containerStyle: {
    position: 'absolute',
    top: 0,
    right: 0,
    ...margin(props),
  },
}))<CloseContainerProps>``
