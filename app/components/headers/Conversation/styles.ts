import { TouchableOpacityProps } from 'react-native'
import { TouchableOpacity } from 'react-native-gesture-handler'
import styled, { css } from 'styled-components/native'
import { margin, MarginProps, styleFn } from 'styled-system'

import { backArrowIcon } from 'assets/images'

import { getColor, mapToTheme, ThemeProps } from 'services/theme'

import Utils from 'utils'

import { Icon } from 'components/ui'

export const Container = styled.View`
  background-color: ${mapToTheme('components.headerConversation.container.bg')};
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
  tintColor: mapToTheme('components.headerConversation.chevronIcon.tintColor')(props),
}))`
  width: 8px;
  height: 14px;
`

export const Avatar = styled.View`
  background-color: ${getColor('backgroundPlate')};
  width: 35px;
  aspect-ratio: 1;
  border-radius: 17.5px;
`

const detailsOnlineCss: styleFn = ({ online }) =>
  online
    ? css`
        justify-content: space-between;
      `
    : css`
        justify-content: center;
      `

type DetailsProps = MarginProps & {
  online: boolean
}

export const Details = styled.View<DetailsProps>`
  flex: 1;
  height: 35px;

  ${margin}
  ${detailsOnlineCss}
`
