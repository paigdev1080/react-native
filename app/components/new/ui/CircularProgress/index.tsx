import { AnimatedCircularProgress } from 'react-native-circular-progress'
import styled from 'styled-components/native'
import { ConfigStyle, system } from 'styled-system'

const systemProps = system({
  tintColor: { property: 'tintColor', scale: 'colors' } as unknown as ConfigStyle,
})

const CircularProgress = styled(AnimatedCircularProgress).attrs((props) => ({
  ...systemProps(props),
}))``

export default CircularProgress
