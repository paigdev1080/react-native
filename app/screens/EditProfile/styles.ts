import { themeGet } from '@styled-system/theme-get'
import { TouchableOpacity } from 'react-native-gesture-handler'
import styled from 'styled-components/native'

import { Icon } from 'components/ui'

export const EditStatusContainer = styled(TouchableOpacity).attrs({
  activeOpacity: 0.7,
})`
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
