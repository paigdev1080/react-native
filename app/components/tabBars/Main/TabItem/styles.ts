import styled, { css } from 'styled-components/native'
import { margin, styleFn } from 'styled-system'

import { getColor, mapToTheme, ThemeProps } from 'services/theme'

import { Icon as IconUI, Text } from 'components/ui'

type ContainerProps = {
  onPress: () => void
  onLongPress: () => void
}

export const Container = styled.Pressable<ContainerProps>`
  flex: 1;
  align-items: center;

  ${margin}
`

export const IconWrapper = styled.View<ThemeProps>`
  position: absolute;
  align-items: center;
  justify-content: center;
  width: 40px;
  height: 40px;
  background-color: ${mapToTheme('components.tabBar.iconWrapper.backgroundColor')};
  border-radius: 20px;
`

type IconProps = {
  focused: boolean
}

export const Icon = styled(IconUI).attrs((props: IconProps) => ({
  tintColor: getColor(props.focused ? 'genericPrimaryActive' : 'genericPrimary')(props),
}))<IconProps>``

const labelFocusedCss: styleFn = ({ focused }) =>
  focused &&
  css`
    color: ${getColor('genericPrimaryActive')};
  `

type LabelProps = {
  focused: boolean
}

export const Label = styled(Text).attrs({
  numberOfLines: 1,
  fontSize: 0,
})<LabelProps>`
  color: ${getColor('genericPrimary')};

  ${labelFocusedCss}
`

const focusMarkerVisibleCss: styleFn = ({ visible }) =>
  visible &&
  css`
    background-color: ${getColor('background')};
  `

export const FocusMarker = styled.View<{ visible?: boolean }>`
  position: absolute;
  width: 62px;
  height: 62px;
  border-radius: 31px;
  top: -11px;
  background-color: transparent;

  ${focusMarkerVisibleCss}
`
