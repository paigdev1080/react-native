import styled from 'styled-components/native'
import { margin, MarginProps, padding, PaddingProps } from 'styled-system'

import { getColor, getSpace } from 'services/theme'

type Props = PaddingProps & MarginProps

export const Container = styled.View<Props>`
  border: solid 1px ${getColor('list.border.color')};
  border-radius: ${getSpace(2)}px;

  ${padding}
  ${margin}
`
export const LabelContainer = styled.View`
  position: absolute;
  left: 15;
  top: -8;
  background-color: ${getColor('list.background.color')};
  padding: 0 3px 0 3px;
`

export const TextInput = styled.TextInput.attrs({
  value: '10',
})`
  font-size: 16;
  flex-grow: 1;
  padding-left: 11px;
`

export const List = styled.FlatList.attrs((props) => ({
  alwaysBounceHorizontal: false,
  contentContainerStyle: {
    ...padding(props),
  },
  horizontal: true,
  showsHorizontalScrollIndicator: false,
}))`
  ${margin}
`
