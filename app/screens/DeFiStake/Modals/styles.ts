import { StyleSheet } from 'react-native'
import styled from 'styled-components/native'
import {
  margin,
  MarginProps,
  padding,
  PaddingProps,
  right,
  RightProps,
  top,
  TopProps,
} from 'styled-system'

import { getColor, getSpace } from 'services/theme'

export const Styles = StyleSheet.create({
  modal: {
    margin: 0,
  },
  safeArea: {
    justifyContent: 'center',
    alignItems: 'center',
  },
})

export const Content = styled.View<MarginProps>`
  align-items: center;
  padding: ${getSpace(5)}px;
  border-radius: 6px;
  background-color: ${getColor('background')};

  ${margin}
`

export const CloseButton = styled.TouchableOpacity<PaddingProps & RightProps & TopProps>`
  position: absolute;
  align-items: flex-end;
  justify-content: center;
  width: 64px;
  height: 52px;

  ${padding}
  ${right}
  ${top}
`

export const ActionButton = styled.TouchableOpacity<MarginProps>`
  align-items: center;
  justify-content: center;
  width: 220px;
  height: 35px;
  border-radius: ${getSpace(2)}px;
  background-color: ${getColor('genericControlSecondary')};

  ${margin}
`
