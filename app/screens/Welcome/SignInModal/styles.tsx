import React from 'react'
import { TextInput as RNTextInput } from 'react-native'
import { themeGet } from '@styled-system/theme-get'
import SmoothPinCodeInput from 'react-native-smooth-pincode-input'
import styled, { css } from 'styled-components/native'
import { margin, MarginProps, styleFn } from 'styled-system'

import { PIN_LENGTH } from 'constants/values'

import { getColor, getSpace } from 'services/theme'

const FIELD_CONTAINER_HEIGHT = 40
const DOT_SIZE = 10

export const FieldContainer = styled.View<MarginProps>`
  align-items: center;
  justify-content: center;
  width: 287px;
  height: ${FIELD_CONTAINER_HEIGHT}px;
  border-radius: 20px;
  background-color: ${getColor('backgroundControl')};

  ${margin}
`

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

export const TextInput = styled(RNTextInput).attrs((props) => ({
  fontSize: themeGet('fontSizes.1')(props),
  placeholderTextColor: getColor('textPlaceholder')(props),
  textAlign: 'center',
}))`
  width: 120px;
  color: ${getColor('textPrimary')};
`

export const PinInput = styled(SmoothPinCodeInput).attrs((props) => ({
  cellSize: 24,
  cellStyle: null,
  cellStyleFocused: null,
  codeLength: PIN_LENGTH,
  keyboardType: 'number-pad',
  mask: <Mask />,
  placeholder: <Placeholder />,
  textStyle: { fontSize: themeGet('fontSizes.1')(props), color: getColor('textPrimary')(props) },
}))``

const accessoryContainerRightCss: styleFn = ({ right }) =>
  right
    ? css`
        right: ${getSpace(5)}px;
      `
    : css`
        left: ${getSpace(5)}px;
      `

export const AccessoryContainer = styled.View<{ right?: boolean }>`
  position: absolute;
  align-items: center;
  justify-content: center;
  width: ${24}px;
  height: ${FIELD_CONTAINER_HEIGHT}px;

  ${accessoryContainerRightCss}
`

export const EyeButton = styled.TouchableOpacity.attrs({ activeOpacity: 0.7 })`
  align-items: center;
  justify-content: center;
  width: 100%;
  height: 100%;
`
