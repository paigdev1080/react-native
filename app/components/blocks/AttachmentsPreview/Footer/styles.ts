import styled, { css } from 'styled-components/native'
import { margin, MarginProps, styleFn } from 'styled-system'

import { getColor, getSpace } from 'services/theme'

export type ContainerProps = MarginProps & {
  size?: number
}

const containerSizeCss: styleFn = ({ size }) =>
  size &&
  css`
    width: ${size}px;
    height: ${size}px;
  `

export const Container = styled.TouchableOpacity.attrs({ activeOpacity: 0.7 })<ContainerProps>`
  align-items: center;
  justify-content: center;
  background-color: ${getColor('block.attachmentsPreview.footer.background')};
  border-radius: ${getSpace(2)}px;

  ${margin}
  ${containerSizeCss}
`
