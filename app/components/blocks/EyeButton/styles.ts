import styled, { css } from 'styled-components/native'
import { styleFn } from 'styled-system'

import { eyeCrossedIcon, eyeIcon } from 'assets/images'

import { mapToTheme, ThemeProps } from 'services/theme'

import { Icon } from 'components/ui'

type EyeIconProps = ThemeProps & {
  active: boolean
}

const iconTintColor = (props: EyeIconProps) => {
  let result = mapToTheme('components.eyeButton.icon.tintColor')(props)

  if (props.active) result = mapToTheme('components.eyeButton.active.icon.tintColor')(props)

  return result
}

const eyeIconSizeCss: styleFn = ({ active }) =>
  active
    ? css`
        width: 24px;
        height: 24px;
      `
    : css`
        width: 24px;
        height: 18px;
      `

export const EyeIcon = styled(Icon).attrs((props: EyeIconProps) => ({
  glyph: props.active ? eyeCrossedIcon : eyeIcon,
  tintColor: iconTintColor(props),
}))<EyeIconProps>`
  ${eyeIconSizeCss}
`
