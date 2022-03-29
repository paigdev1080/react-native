import { TouchableOpacityProps } from 'react-native'
import styled, { css } from 'styled-components/native'
import { margin, MarginProps, position, PositionProps, styleFn } from 'styled-system'

import { getColor } from 'services/theme'

import Utils from 'utils'

import { Row } from 'components/ui'

type BackButtonProps = MarginProps & TouchableOpacityProps & PositionProps

export const Container = styled.View`
  background-color: ${getColor('header.container.bg')};
`

export const BackButton = styled.TouchableOpacity.attrs({
  hitSlop: Utils.Presentational.getHitSlop(12),
})<BackButtonProps>`
  flex-direction: row;
  align-items: center;

  ${margin}
  ${position}
`

type ButtonContainerProps = PositionProps
export const ButtonContainer = styled(Row)<ButtonContainerProps>`
  ${position}
`

const detailsOnlineCss: styleFn = ({ online }) =>
  online &&
  css`
    justify-content: space-around;
  `

type DetailsProps = MarginProps & {
  online?: boolean
}

export const Details = styled.View<DetailsProps>`
  flex: 1;
  height: 35px;
  justify-content: center;

  ${margin}
  ${detailsOnlineCss}
`
