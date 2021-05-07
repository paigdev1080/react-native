import { PixelRatio } from 'react-native'
import styled, { css } from 'styled-components/native'
import { margin, MarginProps, styleFn } from 'styled-system'

import { getColor, getSpace } from 'services/theme'

import { Text } from 'components/ui'

export const CONTAINER_HEIGHT = 36

type EmptyProps = {
  empty?: boolean
}
export type ContainerProps = MarginProps & EmptyProps

const containerEmptyCss: styleFn = ({ empty }) =>
  empty &&
  css`
    background-color: ${getColor('borderLightest')};
  `

export const Container = styled.TouchableOpacity<ContainerProps>`
  flex-direction: row;
  align-items: center;
  height: ${CONTAINER_HEIGHT}px;
  padding: 0 ${getSpace(3)}px;
  border: solid ${PixelRatio.roundToNearestPixel(0.5)}px ${getColor('borderLightest')};
  border-radius: 4px;

  ${margin}
  ${containerEmptyCss}
`

const textEmptyCss: styleFn = ({ empty }) =>
  empty &&
  css`
    color: ${getColor('borderLightest')};
  `

export const Index = styled(Text).attrs({ medium: true })<EmptyProps>`
  color: ${getColor('textSuccess')};

  ${textEmptyCss}
`

export const Title = styled(Text).attrs({ medium: true })<EmptyProps>`
  ${textEmptyCss}
`
