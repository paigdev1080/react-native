import styled from 'styled-components/native'

import { arrowIcon, natureDarkImage, natureImage } from 'assets/images'

import { getColor, styles } from 'services/theme'

import { Icon, Image } from 'components/ui'

type BackgroundProps = {
  darkMode?: boolean
}

export const Background = styled(Image).attrs((props: BackgroundProps) => ({
  source: props.darkMode ? natureDarkImage : natureImage,
  resizeMode: Image.resizeMode.cover,
}))<BackgroundProps>`
  height: 75%;

  ${styles.absoluteFullSize()}
`

export const Body = styled.View`
  background-color: ${getColor('background')};
  border-top-left-radius: 40px;
  border-top-right-radius: 40px;
`

export const LogInIcon = styled(Icon).attrs({
  glyph: arrowIcon,
})`
  width: 5px;
  height: 10px;
  transform: rotate(180deg);
`
