import { TextInputProps } from 'react-native'
import { themeGet } from '@styled-system/theme-get'
import styled from 'styled-components/native'
import { margin, MarginProps } from 'styled-system'

import { getColor, getSpace } from 'services/theme'

type AddressInputProps = TextInputProps & MarginProps

export const Container = styled.Pressable`
  flex: 1;
  padding: ${getSpace(5)}px ${getSpace(6)}px;
`

export const AddressInput = styled.TextInput.attrs((props) => ({
  placeholderTextColor: getColor('textSecondary')(props),
}))<AddressInputProps>`
  height: 48px;
  padding: 0 ${getSpace(5)}px;
  border: solid 1px ${getColor('borderUltraLight')};
  border-radius: 4px;
  color: ${themeGet('colors.text')};

  ${margin}
`
