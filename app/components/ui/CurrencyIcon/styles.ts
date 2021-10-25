import styled, { css } from 'styled-components/native'
import { styleFn } from 'styled-system'

import { getColor } from 'services/theme'

type PlaceholderProps = {
  size?: number
}

const placeholderSizeCss: styleFn = ({ size }) =>
  size &&
  css`
    width: ${size};
    height: ${size};
    border-radius: ${size / 2};
  `

// TODO: temp
export const Placeholder = styled.View<PlaceholderProps>`
  background-color: ${getColor('genericControlSecondary')};
  opacity: 0.4;

  ${placeholderSizeCss}
`
