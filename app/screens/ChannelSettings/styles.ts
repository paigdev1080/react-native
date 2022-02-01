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

import { Column, Row } from 'components/ui'

type InviteLinkChannel = BorderProps & BorderRadiusProps
export const InviteLinkChannel = styled(Column)<InviteLinkChannel>`
  ${border}
  ${borderRadius}
`

type ButtonContainer = LayoutProps & MarginProps
export const ButtonContainer = styled(Container)<ButtonContainer>`
  flex-direction: row;
  ${layout}
  ${margin}
`

type SelectLabelProps = BorderRadiusProps & FlexboxProps

export const SelectLabel = styled(Row)<SelectLabelProps>`
  align-items: center;

  ${borderRadius}
  ${flexbox}
`

type SelectRowProps = BorderProps

export const SelectRow = styled(Row)<SelectRowProps>`
  align-items: center;
  width: 100%;
  min-height: 48px;
  flex-wrap: wrap;

  ${border}
`

type RadioButtonContainerProps = MarginProps & FlexboxProps
export const RadioButtonContainer = styled(TouchableOpacity)<RadioButtonContainerProps>`
  flex-direction: row;
  align-items: center;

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
