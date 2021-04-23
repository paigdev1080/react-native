import styled, { css } from 'styled-components/native'
import { margin, MarginProps, padding, PaddingProps, styleFn } from 'styled-system'

import { getColor } from 'services/theme'

type ContainerProps = PaddingProps

export const Container = styled.View<ContainerProps>`
  height: 100%;
  align-items: center;
  flex-direction: row;

  ${padding};
`

export const Avatar = styled.View`
  background-color: ${getColor('backgroundPlate')};
  width: 50px;
  aspect-ratio: 1;
  border-radius: 25px;
`

type DetailsProps = MarginProps & {
  hasStatus: boolean
}

const detailsHasStatusCss: styleFn = ({ hasStatus }) =>
  hasStatus
    ? css`
        justify-content: space-between;
      `
    : css`
        justify-content: center;
      `

export const Details = styled.View<DetailsProps>`
  flex: 1;
  height: 50px;

  ${margin}
  ${detailsHasStatusCss}
`
