import { TouchableOpacity } from 'react-native-gesture-handler'
import styled from 'styled-components/native'

import { getColor, styles } from 'services/theme'

import { Icon } from 'components/ui'

type ContainerProps = {
  shadow: string
}

export const Container = styled.View<ContainerProps>`
  flex-direction: row;
  width: 100%;
  height: 78px;
  border-radius: 4px;
  background-color: ${getColor('communicationPanel.container.bg')};

  ${styles.shadowComposite}
`

export const Method = styled(TouchableOpacity).attrs({
  activeOpacity: 0.7,
  containerStyle: {
    flex: 1,
  },
})`
  flex: 1;
  align-items: center;
  justify-content: center;
`

export const MethodIconContainer = styled.View`
  align-items: center;
  justify-content: center;
  width: 28px;
  aspect-ratio: 1;
  border-radius: 14px;
  background-color: ${getColor('communicationPanel.methodIconContainer.bg')};
`

export const MethodIcon = styled(Icon).attrs({
  tintColor: 'communicationPanel.methodIcon.tintColor',
})``
