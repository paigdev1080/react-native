import { TouchableWithoutFeedback } from 'react-native-gesture-handler'
import styled from 'styled-components/native'
import { mapToTheme } from 'styled-map'
import { padding, PaddingProps } from 'styled-system'

type ContainerProps = PaddingProps

export const Container = styled(TouchableWithoutFeedback).attrs({
  containerStyle: {
    position: 'absolute',
    bottom: -7,
    // left: 0,
    // right: 0,
  },
})<ContainerProps>`
  height: 27px;
  border-radius: 14px;
  flex-direction: row;
  align-items: center;
  justify-content: center;
  background-color: ${mapToTheme('components.photoPicker.button.bg')};
  border: 3px solid ${mapToTheme('components.photoPicker.button.borderColor')};

  ${padding}
`
