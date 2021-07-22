import { StyleSheet } from 'react-native'
import styled from 'styled-components/native'
import { position, PositionProps } from 'styled-system'

import { getSpace } from 'services/theme'

import { Image } from 'components/ui'

export const LINK_PREVIEW_IMAGE_SIZE = 48

export const Styles = StyleSheet.create({
  linkContent: {
    flexShrink: 1,
  },
})

export const SelectionContainer = styled.View<PositionProps>`
  position: absolute;

  ${position}
`

export const LinkPreviewImage = styled(Image).attrs({
  size: LINK_PREVIEW_IMAGE_SIZE,
})`
  border-radius: ${getSpace(2)}px;
`
