import styled from 'styled-components/native'
import { padding, PaddingProps } from 'styled-system'

export const SectionList = styled.SectionList.attrs((props) => ({
  contentContainerStyle: {
    backgroundColor: 'red',
    flex: 1,
    ...padding(props),
  },
}))<PaddingProps>``
