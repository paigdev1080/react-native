import { ScrollViewProps } from 'react-native'
import { KeyboardAwareScrollView as KeyboardAwareScrollViewRN } from 'react-native-keyboard-aware-scroll-view'
import styled from 'styled-components/native'
import { margin, MarginProps, padding, PaddingProps } from 'styled-system'

type Props = MarginProps &
  PaddingProps &
  ScrollViewProps & {
    keyboardOpeningTime?: number
  }

const KeyboardAwareScrollView = styled(KeyboardAwareScrollViewRN).attrs((props: Props) => ({
  contentContainerStyle: {
    ...(props.contentContainerStyle as Record<string, unknown>),
    ...padding(props),
  },
}))<Props>`
  ${margin}
`

KeyboardAwareScrollView.defaultProps = {
  extraHeight: 0,
  keyboardOpeningTime: 0,
  keyboardShouldPersistTaps: 'always',
}

export default KeyboardAwareScrollView
