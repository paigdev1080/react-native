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

export const Cover = styled.View`
  position: absolute;
  align-items: center;
  justify-content: center;
  top: 0;
  right: 0;
  bottom: 0;
  left: 0;
`
