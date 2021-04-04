import styled from 'styled-components/native'

import { mapToTheme, ThemeProps } from 'services/theme'

import { Text } from 'components/ui'

export const Container = styled.TouchableOpacity`
  flex: 1;
  align-items: center;
  justify-content: center;
`

export const Title = styled(Text).attrs({
  fontSize: 2,
  semiBold: true,
})<ThemeProps>`
  color: ${mapToTheme('components.sectionControl.title.color')};
`
