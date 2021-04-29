import { UIActivityIndicator } from 'react-native-indicators'
import styled from 'styled-components/native'

import { getColor, ThemeProps } from 'services/theme'

export const Indicator = styled(UIActivityIndicator).attrs((props: ThemeProps) => ({
  color: getColor('chat.indicator.color')(props),
  size: 24,
}))``
