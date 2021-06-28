import { PixelRatio, TouchableOpacityProps } from 'react-native'
import { TouchableOpacity } from 'react-native-gesture-handler'
import LinearGradient from 'react-native-linear-gradient'
import styled from 'styled-components/native'
import { margin, MarginProps } from 'styled-system'

import { backArrowIcon, editIcon } from 'assets/images'

import { getColor, ThemeProps } from 'services/theme'

import Utils from 'utils'

import { Icon, StatusBar as StatusBarUI, Text as TextUI } from 'components/ui'

export const AVATAR_CONTAINER_HEIGHT = 133

export const BlankContainer = styled.View`
  background-color: ${getColor('header.container.bg')};
`

export const ImageContainer = styled.ImageBackground`
  background-color: ${getColor('header.container.bg')};
  width: 100%;
`

type ActionButtonProps = MarginProps & TouchableOpacityProps

export const ActionButton = styled(TouchableOpacity).attrs({
  hitSlop: Utils.Presentational.getHitSlop(12),
  activeOpacity: 0.7,
})<ActionButtonProps>`
  height: 100%;
  flex-direction: row;
  align-items: center;

  ${margin}
`

type TopContainerProps = MarginProps

export const TopContainer = styled.View<TopContainerProps>`
  position: absolute;
  top: 0;
  left: 0;
  flex-direction: row;
  align-items: center;
  height: 56px;

  ${margin}
`

export const ChevronIcon = styled(Icon).attrs({
  glyph: backArrowIcon,
  tintColor: 'header.chevronIcon.tintColor',
})`
  width: 8px;
  height: 14px;
`

export const EditIcon = styled(Icon).attrs({
  glyph: editIcon,
  tintColor: 'header.chevronIcon.tintColor',
})`
  width: 16px;
  height: 16px;
`

export const Text = styled(TextUI)`
  color: ${getColor('header.text.color')};
  text-align: center;
`

export const StatusBar = styled(StatusBarUI).attrs((props: ThemeProps) => ({
  barStyle: getColor('header.statusBar.color')(props),
}))``

export const AvatarContainer = styled.View`
  position: absolute;
  bottom: -${PixelRatio.roundToNearestPixel(AVATAR_CONTAINER_HEIGHT / 2)}px;
  align-self: center;
`

export const GradientLayer = styled(LinearGradient).attrs((props) => {
  return {
    colors: [
      getColor('screen.editProfile.header.gradientLayer.from')(props),
      getColor('screen.editProfile.header.gradientLayer.to')(props),
    ],
  }
})`
  position: absolute;
  width: 100%;
  height: 100%;
`
