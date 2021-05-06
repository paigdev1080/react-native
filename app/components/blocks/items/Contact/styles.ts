import { TouchableOpacity } from 'react-native-gesture-handler'
import styled, { css } from 'styled-components/native'
import { margin, MarginProps, padding, PaddingProps, styleFn } from 'styled-system'

import { getColor } from 'services/theme'

import { Text } from 'components/ui'

export const Container = styled.View`
  flex: 1;
  flex-direction: row;
`

type ContentProps = PaddingProps & {
  first: boolean
}

const contentFirstCss: styleFn = ({ first }) =>
  !first &&
  css`
    border-top-width: 1px;
    border-top-color: ${getColor('list.separator.bg')};
  `

export const Content = styled(TouchableOpacity).attrs({
  activeOpacity: 0.7,
  containerStyle: {
    flex: 1,
  },
})<ContentProps>`
  flex: 1;
  flex-direction: row;
  align-items: center;

  ${padding}
  ${contentFirstCss}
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

export const Letter = styled(Text)`
  color: ${getColor('list.item.letter.color')};
`
