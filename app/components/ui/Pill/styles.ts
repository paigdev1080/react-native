import styled from 'styled-components/native'
import { margin, MarginProps, padding, PaddingProps } from 'styled-system'

import { mapToTheme, ThemeProps } from 'services/theme'

export type ContainerProps = MarginProps & PaddingProps

const CONTAINER_HEIGHT = 28

export const Container = styled.TouchableOpacity.attrs({ activeOpacity: 0.7 })<
  ContainerProps & ThemeProps
>`
  align-items: center;
  justify-content: center;
  background-color: ${mapToTheme('components.button.container.backgroundColor')};
  width: 75px;
  height: ${CONTAINER_HEIGHT}px;
  border-radius: ${CONTAINER_HEIGHT / 2}px;

  ${margin}
  ${padding}
`
