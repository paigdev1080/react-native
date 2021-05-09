import { themeGet } from '@styled-system/theme-get'
import styled from 'styled-components/native'

import { Icon } from 'components/ui'

export const EditStatusContainer = styled.View`
  align-items: center;
  justify-content: center;
  width: 24px;
  aspect-ratio: 1;
  background-color: ${themeGet('screen.editProfile.pencilContainer.bg')};
  border-radius: 12px;
`

export const EditStatusIcon = styled(Icon).attrs((props) => ({
  tintColor: themeGet('screen.editProfile.pencil.tintColor')(props),
}))``
