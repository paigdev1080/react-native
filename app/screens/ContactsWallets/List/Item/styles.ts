import styled, { css } from 'styled-components/native'
import { margin, MarginProps, padding, PaddingProps, styleFn } from 'styled-system'

import { getColor } from 'services/theme'

import { Text } from 'components/ui'

export const Container = styled.TouchableOpacity<PaddingProps>`
  flex: 1;
  flex-direction: row;
  align-items: center;
  height: 74px;

  ${padding}
`

type DetailsProps = MarginProps & {
  hasStatus: boolean
}

const detailsHasStatusCss: styleFn = ({ hasStatus }) =>
  hasStatus
    ? css`
        justify-content: space-around;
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

export const Title = styled(Text)`
  flex-shrink: 1;
  color: ${getColor('list.item.title.color')};
`

export const Description = styled(Text)`
  flex-shrink: 1;
  color: ${getColor('list.item.description.color')};
`
