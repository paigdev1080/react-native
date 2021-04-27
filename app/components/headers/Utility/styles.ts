import { TouchableOpacityProps } from 'react-native'
import { TouchableOpacity } from 'react-native-gesture-handler'
import styled from 'styled-components/native'
import { margin, MarginProps } from 'styled-system'

import { backArrowIcon } from 'assets/images'

import { mapToTheme, ThemeProps } from 'services/theme'

import Utils from 'utils'

import { Icon } from 'components/ui'

export const Container = styled.View`
  background-color: ${mapToTheme('components.headerUtility.container.bg')};
`

type ActionButtonProps = MarginProps & TouchableOpacityProps

export const ActionButton = styled(TouchableOpacity).attrs({
  hitSlop: Utils.Presentational.getHitSlop(12),
})<ActionButtonProps>`
  flex-direction: row;
  align-items: center;

  ${margin}
`

export const ChevronIcon = styled(Icon).attrs((props: ThemeProps) => ({
  glyph: backArrowIcon,
  tintColor: mapToTheme('components.headerUtility.chevronIcon.tintColor')(props),
}))`
  width: 8px;
  height: 14px;
`
