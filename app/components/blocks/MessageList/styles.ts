import { RecyclerListView } from 'recyclerlistview'
import styled from 'styled-components/native'
import { padding, PaddingProps } from 'styled-system'

type ListProps = PaddingProps

export const List = styled(RecyclerListView).attrs((props) => ({
  canChangeSize: true,
  forceNonDeterministicRendering: true,
  contentContainerStyle: {
    ...padding(props),
  },
}))<ListProps>``

export const Item = styled.View`
  flex: 1;
`
