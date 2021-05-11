import React from 'react'
import SmoothPinCodeInput from 'react-native-smooth-pincode-input'
import styled from 'styled-components/native'
import { margin, MarginProps } from 'styled-system'

import { PIN_LENGTH } from 'constants/values'

import { getColor, getFontSize } from 'services/theme'

const DOT_SIZE = 14
const INPUT_CELL_SIZE = 40

const Dot = styled.View`
  width: ${DOT_SIZE}px;
  height: ${DOT_SIZE}px;
  border-radius: ${DOT_SIZE / 2}px;
`

const Placeholder = styled(Dot)`
  background-color: ${getColor('genericControlSecondaryDisabled')};
`

const Mask = styled(Dot)`
  background-color: ${getColor('genericControlSecondary')};
`

export const PinInputContainer = styled.View<MarginProps>`
  justify-content: center;
  height: ${INPUT_CELL_SIZE}px;
  padding: 0 20px;
  background-color: ${getColor('backgroundControl')};
  border-radius: ${INPUT_CELL_SIZE / 2}px;

  ${margin}
`

export const PinInput = styled(SmoothPinCodeInput).attrs((props) => ({
  cellSize: INPUT_CELL_SIZE,
  cellStyle: null,
  cellStyleFocused: null,
  codeLength: PIN_LENGTH,
  keyboardType: 'number-pad',
  mask: <Mask />,
  password: true,
  placeholder: <Placeholder />,
  textStyle: { fontSize: getFontSize(3)(props), color: getColor('textPrimary')(props) },
}))``

export const ActivityIndicator = styled.ActivityIndicator.attrs((props) => ({
  color: getColor('genericPrimary')(props),
}))``
