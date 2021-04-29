import styled from 'styled-components/native'

import { mapToTheme } from 'services/theme'

import { Column } from 'components/ui'

export const Container = styled(Column)`
  background-color: ${mapToTheme('components.tabBar.container.backgroundColor')};
`
