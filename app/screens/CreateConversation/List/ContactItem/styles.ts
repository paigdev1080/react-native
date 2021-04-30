import { TouchableOpacityProps } from 'react-native'
import { TouchableOpacity } from 'react-native-gesture-handler'
import styled, { css } from 'styled-components/native'
import { margin, MarginProps, padding, PaddingProps, styleFn } from 'styled-system'

type ContainerProps = TouchableOpacityProps & PaddingProps

export const Container = styled(TouchableOpacity).attrs({
  activeOpacity: 0.7,
  containerStyle: {
    flex: 1,
  },
})<ContainerProps>`
  flex: 1;
  flex-direction: row;
  align-items: center;

  ${padding};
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
