import styled from 'styled-components/native'

import { mapToTheme } from 'services/theme'

import { Text } from 'components/ui'

const TEXT_LINE_HEIGHT = 20

export const Container = styled.View`
  flex-direction: row;
  margin-horizontal: ${mapToTheme('components.toast.container.marginHorizontal')};
  padding: ${mapToTheme('components.toast.container.paddingVertical')}
    ${mapToTheme('components.toast.container.paddingHorizontal')};
  min-height: ${mapToTheme('components.toast.container.minHeight')};
  background-color: ${mapToTheme('components.toast.container.backgroundColor')};
  border-width: ${mapToTheme('components.toast.container.border.width')};
  border-color: ${mapToTheme('components.toast.container.border.color')};
  border-radius: ${mapToTheme('components.toast.container.border.radius')};
  overflow: hidden;
`

export const Title = styled(Text).attrs({
  numberOfLines: 1,
  lineHeight: TEXT_LINE_HEIGHT,
})`
  align-items: center;
  min-height: ${TEXT_LINE_HEIGHT}px;
  font-size: ${mapToTheme('components.toast.title.fontSize')};
  color: ${mapToTheme('components.toast.title.color')};
`

export const Message = styled(Text).attrs({
  numberOfLines: 3,
  lineHeight: TEXT_LINE_HEIGHT,
})`
  align-items: center;
  min-height: ${TEXT_LINE_HEIGHT}px;
  color: ${mapToTheme('components.toast.message.color')};
  font-size: ${mapToTheme('components.toast.message.fontSize')};
`
