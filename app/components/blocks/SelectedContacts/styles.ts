import { TextInput } from 'react-native'
import { themeGet } from '@styled-system/theme-get'
import styled from 'styled-components/native'
import {
  borderRadius,
  BorderRadiusProps,
  height,
  HeightProps,
  padding,
  PaddingProps,
} from 'styled-system'

import { getColor } from 'services/theme'

import { Row } from 'components/ui'

type SelectLabelProps = BorderRadiusProps

export const SelectLabel = styled(Row)<SelectLabelProps>`
  align-items: center;
  ${borderRadius}
`

export const SelectRow = styled(Row)`
  align-items: center;
  width: 100%;
  min-height: 48px;
  flex-wrap: wrap;
  border-width: 1px;
  border-color: ${themeGet('colors.list.border.color')};
`
type TextControlProps = HeightProps & PaddingProps

export const TextControl = styled(TextInput).attrs((props) => ({
  placeholderTextColor: getColor('textPlaceholder')(props),
}))<TextControlProps>`
  flex: 1;
  ${height}
  ${padding}
`
