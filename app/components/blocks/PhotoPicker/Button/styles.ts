import { TouchableWithoutFeedback } from 'react-native-gesture-handler'
import styled, { css } from 'styled-components/native'
import { mapToTheme } from 'styled-map'
import { padding, PaddingProps, styleFn } from 'styled-system'

type ContainerProps = PaddingProps & {
  small: boolean
}

const containerSmallCss: styleFn = ({ small }) =>
  small &&
  css`
    margin-top: -8px;
    height: 16px;
    border-width: 1px;
  `

export const Container = styled(TouchableWithoutFeedback)<ContainerProps>`
  margin-top: -13px;
  height: 26px;
  border-radius: 14px;
  flex-direction: row;
  flex-shrink: 0;
  align-items: center;
  justify-content: center;
  background-color: ${mapToTheme('components.photoPicker.button.bg')};
  border: 3px solid ${mapToTheme('components.photoPicker.button.borderColor')};

  ${padding}
  ${containerSmallCss}
`
