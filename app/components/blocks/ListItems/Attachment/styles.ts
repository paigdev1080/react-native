import styled, { css } from 'styled-components/native'
import { margin, MarginProps, size, SizeProps, styleFn } from 'styled-system'

import { getColor, getSpace } from 'services/theme'

export type ContainerProps = MarginProps &
  SizeProps & {
    dimensions?: AttachmentListItemDimensions
    rounded?: boolean
  }

const containerRoundedCss: styleFn = ({ rounded }) =>
  rounded &&
  css`
    border-radius: ${getSpace(2)}px;
  `

export const Container = styled.TouchableOpacity.attrs({
  activeOpacity: 0.7,
})<ContainerProps>`
  overflow: hidden;
  background-color: ${getColor('backgroundSecondary')};

  ${margin}
  ${size}
  ${containerRoundedCss}
`
