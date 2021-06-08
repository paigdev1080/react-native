import { themeGet } from '@styled-system/theme-get'
import styled from 'styled-components/native'

import { Icon, Image, Text } from 'components/ui'

type StepIconProps = {
  tintColor: string
}

export const StepIcon = styled(Icon).attrs((props: StepIconProps) => ({
  tintColor: themeGet(props.tintColor)(props),
}))``

export const OpacityButton = styled.TouchableOpacity.attrs({ activeOpacity: 0.7 })``

export const OverlayImage = styled(Image)`
  position: absolute;
  z-index: 2;
`

export const Description = styled(Text)`
  line-height: 25px;
`
