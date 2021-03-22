import { ScrollViewProps } from 'react-native'
import { ScrollView as ScrollViewRN } from 'react-native-gesture-handler'
import styled from 'styled-components/native'
import { margin, MarginProps, padding, PaddingProps } from 'styled-system'

type Props = MarginProps & PaddingProps & ScrollViewProps

const ScrollView = styled(ScrollViewRN).attrs((props: Props) => ({
  contentContainerStyle: {
    ...(props.contentContainerStyle as Record<string, unknown>),
    ...padding(props),
  },
}))<Props>`
  ${margin}
`

export default ScrollView
