import { themeGet } from '@styled-system/theme-get'
import styled from 'styled-components/native'

import { Image as ImageUI } from 'components/ui'

export const Image = styled(ImageUI)`
  position: absolute;
  top: 0;
  right: 0;
  bottom: 0;
  left: 0;
  border-radius: ${themeGet('space.3')}px;
`
