import styled, { css } from 'styled-components/native'
import { margin, styleFn } from 'styled-system'

import { userAvatarDarkIcon, userAvatarIcon } from 'assets/images'

import { getColor } from 'services/theme'

import { Icon, Image as ImageUI } from 'components/ui'

const containerNoImageCss: styleFn = ({ noImage }) =>
  noImage &&
  css`
    align-items: center;
    justify-content: center;
  `

const containerSizeCss: styleFn = ({ size }) =>
  size &&
  css`
    border-radius: ${size / 2}px;
    width: ${size}px;
    height: ${size}px;
  `

export const Container = styled.View`
  flex-shrink: 0;
  overflow: hidden;

  ${margin}
  ${containerNoImageCss}
  ${containerSizeCss}
`

export const Image = styled(ImageUI)`
  position: absolute;
  top: 0;
  right: 0;
  bottom: 0;
  left: 0;
  background-color: ${getColor('backgroundPlate')};
`

type FallbackIconProps = {
  darkMode?: boolean
}

export const FallbackIcon = styled(Icon).attrs((props: FallbackIconProps) => ({
  glyph: props.darkMode ? userAvatarDarkIcon : userAvatarIcon,
}))<FallbackIconProps>`
  position: absolute;
  top: 0;
  right: 0;
  bottom: 0;
  left: 0;
`

const fallbackLabelWrapperBackgroundColorCss: styleFn = ({ backgroundColor }) =>
  backgroundColor &&
  css`
    background-color: ${backgroundColor};
  `

export const FallbackLabelWrapper = styled.View<{ backgroundColor: string }>`
  position: absolute;
  align-items: center;
  justify-content: center;
  top: 0;
  right: 0;
  bottom: 0;
  left: 0;

  ${fallbackLabelWrapperBackgroundColorCss};
`
