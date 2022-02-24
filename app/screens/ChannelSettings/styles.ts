import { TouchableOpacity } from 'react-native'
import styled from 'styled-components/native'
import {
  border,
  BorderProps,
  borderRadius,
  BorderRadiusProps,
  flexbox,
  FlexboxProps,
  layout,
  LayoutProps,
  margin,
  MarginProps,
} from 'styled-system'

import { Container } from 'screens/DeFi/Header/Button/styles'

import { Row } from 'components/ui'

type ButtonContainer = LayoutProps & MarginProps
export const ButtonContainer = styled(Container)<ButtonContainer>`
  flex-direction: row;
  ${layout}
  ${margin}
`

type RadioButtonContainerProps = MarginProps & FlexboxProps
export const RadioButtonContainer = styled(TouchableOpacity)<RadioButtonContainerProps>`
  flex-direction: row;
  align-items: center;
  ${flexbox}
  ${margin}
`

type ChosenRadioCircleProps = BorderProps & BorderRadiusProps
export const ChosenRadioCircle = styled(Row)<ChosenRadioCircleProps>`
  ${border}
  ${borderRadius}
`

type ChosenRadioProps = BorderProps
export const ChosenRadio = styled(Row)<ChosenRadioProps>`
  ${borderRadius}
`

type NotChosenRadioProps = BorderProps & BorderRadiusProps

export const NotChosenRadio = styled(Row)<NotChosenRadioProps>`
  ${border}
  ${borderRadius}
`
