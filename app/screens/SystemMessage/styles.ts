import styled from 'styled-components/native'

import { getColor } from 'services/theme'

export const ActivityIndicator = styled.ActivityIndicator.attrs((props) => ({
  color: getColor('genericPrimary')(props),
  size: 'large',
}))``
