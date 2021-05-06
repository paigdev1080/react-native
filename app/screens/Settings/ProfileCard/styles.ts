import styled, { css } from 'styled-components/native'
import { margin, MarginProps, padding, PaddingProps, styleFn } from 'styled-system'

import { backArrowIcon } from 'assets/images'

import { getColor, styles } from 'services/theme'

import { Icon, Text as TextUI } from 'components/ui'

type ContainerProps = MarginProps & PaddingProps

export const Container = styled.View<ContainerProps>`
  height: 74px;
  flex-direction: row;
  align-items: center;
  background-color: ${getColor('settings.profileCard.container.bg')};

  ${margin}
  ${padding}
  ${styles.shadowComposite}
`

type DetailsProps = MarginProps & {
  hasStatus: boolean
}

const detailsHasStatusCss: styleFn = ({ hasStatus }) =>
  hasStatus
    ? css`
        justify-content: space-around;
      `
    : css`
        justify-content: center;
      `

export const Details = styled.View<DetailsProps>`
  flex: 1;
  height: 50px;

  ${margin}
  ${detailsHasStatusCss}
`

export const Text = styled(TextUI)`
  flex-shrink: 1;
  color: ${getColor('settings.profileCard.text.color')};
`

export const ChevronIcon = styled(Icon).attrs({
  glyph: backArrowIcon,
  tintColor: 'settings.profileCard.chevronIcon.tintColor',
})`
  width: 8px;
  height: 14px;
  transform: rotateY(180deg);
`
