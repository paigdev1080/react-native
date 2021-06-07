import { themeGet } from '@styled-system/theme-get'
import styled from 'styled-components/native'

import Icon from 'components/ui/Icon'

type StepIconProps = {
  tintColor: string
}

export const StepIcon = styled(Icon).attrs((props: StepIconProps) => ({
  tintColor: themeGet(props.tintColor)(props),
}))``

export const Button = styled.TouchableOpacity.attrs({ activeOpacity: 0.7 })``
