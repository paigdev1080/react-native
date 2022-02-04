import { TextInput, TextInputProps } from 'react-native'
import styled from 'styled-components/native'
import {
  border,
  BorderProps,
  borderRadius,
  BorderRadiusProps,
  height,
  HeightProps,
  margin,
  MarginProps,
  padding,
  PaddingProps,
  position,
  PositionProps,
} from 'styled-system'

import { Row } from 'components/ui'

type TextControlProps = MarginProps &
  PaddingProps &
  BorderProps &
  HeightProps &
  PositionProps &
  TextInputProps &
  BorderRadiusProps

export const TextControl = styled(TextInput)<TextControlProps>`
  flex: 1;

  ${margin}
  ${padding}
  ${border}
  ${height}
  ${position}
  ${borderRadius}
`

type DividerProps = MarginProps & BorderProps
export const Divider = styled(Row)<DividerProps>`
  ${margin}
  ${border}
`
