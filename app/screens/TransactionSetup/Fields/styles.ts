import styled from 'styled-components/native'
import { left, LeftProps, margin, MarginProps, padding, PaddingProps } from 'styled-system'

import { getColor } from 'services/theme'

export type ContainerProps = MarginProps & PaddingProps

export const Container = styled.View<ContainerProps>`
  flex-direction: row;
  align-items: center;
  justify-content: space-between;
  height: 56px;
  border: solid 1px ${getColor('borderUltraLight')};
  border-radius: 4px;

  ${margin}
  ${padding}
`

export const TextInput = styled.TextInput.attrs((props) => ({
  placeholderTextColor: getColor('textDescription')(props),
}))<MarginProps>`
  width: 100%;
  height: 44px;
  color: ${getColor('screen.transactionSetup.amountFieldTextColor')};

  ${margin}
`

export const AccessoryContainer = styled.View<LeftProps>`
  position: absolute;
  align-items: center;
  justify-content: center;
  height: 100%;
  width: 30px;

  ${left}
`
