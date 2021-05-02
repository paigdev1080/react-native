import styled from 'styled-components/native'

// TODO: this icon is cut-off in the process of exporting from figma. update
import { backArrowIcon } from 'assets/images'

import { mapToTheme, ThemeProps } from 'services/theme'

import { Icon } from 'components/ui'

export const ACCESSORY_WIDTH = 44

type ComponentProps = ThemeProps & {
  colorless?: boolean
}

export const Container = styled.View<ComponentProps>`
  background-color: ${mapToTheme('components.header.generic.background')};
`

export const BackArrowIcon = styled(Icon).attrs((props: ComponentProps) => ({
  glyph: backArrowIcon,
  tintColor: mapToTheme('components.header.generic.content')(props),
}))<ComponentProps>`
  width: 9px;
  height: 14px;
`

export const BackButton = styled.TouchableOpacity`
  flex-shrink: 0;
  flex-direction: row;
  align-items: center;
  height: 100%;
  width: ${ACCESSORY_WIDTH}px;
`
