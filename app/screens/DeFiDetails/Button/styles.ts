import styled from 'styled-components/native'
import { padding, PaddingProps } from 'styled-system'

import { mapToTheme, ThemeProps } from 'services/theme'

type ContainerProps = PaddingProps & ThemeProps

export const Container = styled.TouchableOpacity.attrs({ activeOpacity: 0.7 })<ContainerProps>`
  ${padding}
  flex: 1;
  background-color: ${mapToTheme('components.button.container.backgroundColor')};

  justify-content: center;
  align-items: center;
  border-radius: 2px;
`
