import { TouchableWithoutFeedback } from 'react-native-gesture-handler'
import styled from 'styled-components/native'
import { margin, MarginProps, padding, PaddingProps } from 'styled-system'

import { userAvatarDarkIcon, userAvatarIcon } from 'assets/images'

import { getColor } from 'services/theme'

import { Icon, Image } from 'components/ui'

export type ContainerProps = MarginProps & PaddingProps

export const Container = styled(TouchableWithoutFeedback)<MarginProps>`
  align-items: center;
  justify-content: center;

  ${margin}
  ${padding}
`

type FallbackIconProps = MarginProps & {
  darkMode?: boolean
}

export const FallbackIcon = styled(Icon).attrs((props: FallbackIconProps) => ({
  glyph: props.darkMode ? userAvatarDarkIcon : userAvatarIcon,
  size: 120,
}))<FallbackIconProps>``

export const Photo = styled(Image).attrs({
  resizeMode: 'cover',
  size: 120,
})`
  border-radius: 60px;
  background-color: ${getColor('backgroundPlate')};
`
