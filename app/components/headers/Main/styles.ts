import { TouchableOpacity } from 'react-native-gesture-handler'
import styled, { css } from 'styled-components/native'
import { styleFn } from 'styled-system'

import { backArrowIcon } from 'assets/images'

import { Icon, Text } from 'components/ui'

const CONTENT_INSET = 24
const EDGE_WIDTH = 55
const TITLE_HORIZONTAL_SPACE = 8

const titleHasEdgeCss = ({ hasEdge }) => css`
  margin-horizontal: ${hasEdge
    ? CONTENT_INSET + EDGE_WIDTH + TITLE_HORIZONTAL_SPACE
    : CONTENT_INSET}px;
`

export const Title = styled(Text).attrs({
  semiBold: true,
  numberOfLines: 1,
})`
  flex-grow: 1;
  text-align: center;

  ${titleHasEdgeCss}
`

const edgeLeftCss: styleFn = ({ left }) =>
  left &&
  css`
    left: ${CONTENT_INSET}px;
    align-items: flex-start;
  `

const edgeRightCss: styleFn = ({ right }) =>
  right &&
  css`
    right: ${CONTENT_INSET}px;
    align-items: flex-end;
  `

type EdgeProps = {
  left?: boolean
  right?: boolean
}

export const Edge = styled.View<EdgeProps>`
  width: ${EDGE_WIDTH}px;
  position: absolute;
  top: 0;
  bottom: 0;
  justify-content: center;

  ${edgeLeftCss}
  ${edgeRightCss}
`

export const ActionButton = styled(TouchableOpacity)<{ onPress: () => void }>`
  flex-direction: row;
  align-items: center;
`

export const ChevronIcon = styled(Icon).attrs({
  glyph: backArrowIcon,
  tintColor: 'genericPrimaryActive',
})`
  width: 8px;
  height: 14px;
`
