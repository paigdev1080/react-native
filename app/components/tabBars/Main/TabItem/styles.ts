import styled, { css } from 'styled-components/native'
import { margin, styleFn } from 'styled-system'

import { mapToTheme, ThemeProps } from 'services/theme'

import { Icon as IconUI, Text } from 'components/ui'

type ContainerProps = {
  onPress: () => void
  onLongPress: () => void
}

export const Container = styled.Pressable<ContainerProps>`
  flex: 1;
  align-items: center;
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

interface Focusable {
  focused?: boolean
}

export const Icon = styled(IconUI).attrs((props: Focusable & ThemeProps) => ({
  tintColor: mapToTheme('components.tabBar.icon.tintColor')(props),
}))<Focusable>``

export const Label = styled(Text).attrs({
  medium: true,
  numberOfLines: 1,
  fontSize: 0,
})<Focusable & ThemeProps>`
  color: ${mapToTheme('components.tabBar.label.color')};
`

const focusMarkerVisibleCss: styleFn = ({ visible }) =>
  visible &&
  css`
    background-color: ${mapToTheme('components.tabBar.FocusMarker.backgroundColor')};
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
