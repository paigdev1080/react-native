import { themeGet } from '@styled-system/theme-get'
import styled from 'styled-components/native'

import { Image as ImageUI } from 'components/ui'

export const Image = styled(ImageUI)`
  width: 160px;
  aspect-ratio: 1;
  border-radius: ${themeGet('space.3')}px;
`
