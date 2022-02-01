import { TextInput, TextInputProps, TouchableOpacity } from 'react-native'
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

type UploadPictureButtonProps = PaddingProps

export const UploadPictureBtn = styled(TouchableOpacity)<UploadPictureButtonProps>`
  ${padding}
`

type TextControlProps = PaddingProps &
  BorderProps &
  HeightProps &
  PositionProps &
  TextInputProps &
  BorderRadiusProps

export const TextControl = styled(TextInput)<TextControlProps>`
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
