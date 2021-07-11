import styled from 'styled-components/native'
import { margin, MarginProps, size, SizeProps } from 'styled-system'

import { getColor } from 'services/theme'

export type ContainerProps = MarginProps & SizeProps

export const Container = styled.TouchableOpacity.attrs({ activeOpacity: 0.7 })<ContainerProps>`
  background-color: ${getColor('backgroundSecondary')};

  ${margin}
  ${size}
`
