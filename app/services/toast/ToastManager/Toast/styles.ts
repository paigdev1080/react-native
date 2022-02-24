import styled, { css } from 'styled-components/native'
import { styleFn } from 'styled-system'

import { mapToTheme } from 'services/theme'

import { Text } from 'components/ui'

const containerColorCss: styleFn = ({ success, error, info }) => {
  let color = 'components.toast.container.backgroundColor.info'
  if (success) color = 'components.toast.container.backgroundColor.success'
  if (info) color = 'components.toast.container.backgroundColor.info'
  if (error) color = 'components.toast.container.backgroundColor.error'
  return css`
    background-color: ${mapToTheme(color)};
  `
}

export const Container = styled.View`
  flex-direction: row;
  margin-horizontal: ${mapToTheme('components.toast.container.marginHorizontal')};
  padding-horizontal: ${mapToTheme('components.toast.container.paddingHorizontal')};
  min-height: ${mapToTheme('components.toast.container.minHeight')};
  border-width: ${mapToTheme('components.toast.container.border.width')};
  border-color: ${mapToTheme('components.toast.container.border.color')};
  border-radius: ${mapToTheme('components.toast.container.border.radius')};
  overflow: hidden;
  align-items: center;
  ${containerColorCss}
`

export const Details = styled.View`
  flex: 1;
  padding-vertical: ${mapToTheme('components.toast.details.paddingVertical')};
  padding-right: ${mapToTheme('components.toast.details.paddingRight')};
  padding-left: ${mapToTheme('components.toast.details.paddingLeft')};
  justify-content: center;
`

export const Title = styled(Text).attrs({
  numberOfLines: 1,
})`
  font-size: ${mapToTheme('components.toast.title.fontSize')};
  color: ${mapToTheme('components.toast.title.color')};
`

const messageHasTitleCss: styleFn = ({ hasTitle }) =>
  hasTitle &&
  css`
    margin-top: ${mapToTheme('components.toast.message.hasTitle.marginTop')};
  `

export const Message = styled(Text).attrs({
  numberOfLines: 3,
})`
  color: ${mapToTheme('components.toast.message.color')};
  font-size: ${mapToTheme('components.toast.message.fontSize')};

  ${messageHasTitleCss}
`
