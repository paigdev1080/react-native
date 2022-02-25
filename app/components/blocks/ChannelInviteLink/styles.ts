import styled from 'styled-components/native'
import { layout, LayoutProps, margin, MarginProps, padding, PaddingProps } from 'styled-system'

import { getSpace, mapToTheme, ThemeProps } from 'services/theme'

export const Content = styled.View`
  flex-direction: row;
  align-items: center;
  height: 46px;
  padding: 0 ${getSpace(4)}px;
  border: 1px solid #e6e6e6;
  border-radius: 8px;
`

type ContainerProps = PaddingProps & ThemeProps

const Container = styled.TouchableOpacity.attrs({ activeOpacity: 0.7 })<ContainerProps>`
  ${padding}
  background-color: ${mapToTheme('components.button.container.backgroundColor')};

  justify-content: center;
  align-items: center;
  border-radius: 8px;
`

type ButtonContainer = LayoutProps & MarginProps
export const ButtonContainer = styled(Container)<ButtonContainer>`
  flex: 1;
  flex-direction: row;

  ${layout}
  ${margin}
`
