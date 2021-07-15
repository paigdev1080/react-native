import styled from 'styled-components/native'
import { margin, MarginProps } from 'styled-system'

import { chevronLeftIcon, trashIcon } from 'assets/images'

import { Icon } from 'components/ui'

export type ContainerProps = MarginProps

export const Container = styled.View<ContainerProps>`
  flex: 1;
  flex-direction: row;
  align-items: center;
  height: 37px;
  border-radius: 8px;

  ${margin};
`

export const ChevronIcon = styled(Icon).attrs({
  glyph: chevronLeftIcon,
  width: 8,
  height: 14,
  tintColor: 'textSecondary',
})``

export const DeleteIcon = styled(Icon).attrs({
  glyph: trashIcon,
  width: 17,
  height: 18,
  tintColor: 'statusNegative',
})``
