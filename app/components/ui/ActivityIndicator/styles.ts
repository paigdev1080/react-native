import styled from 'styled-components/native'
import { margin, MarginProps } from 'styled-system'

import { mapToTheme, ThemeProps } from 'services/theme'

type ContainerProps = ThemeProps &
  MarginProps & {
    idle?: boolean
    offline?: boolean
    online?: boolean
  }

export const Container = styled.View<ContainerProps>`
  width: 7px;
  aspect-ratio: 1;
  border-radius: 3.5px;
  background-color: ${mapToTheme('components.activityIndicator.container.bg')};

  ${margin}
`
