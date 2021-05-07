import { TouchableOpacity } from 'react-native-gesture-handler'
import styled, { css } from 'styled-components/native'
import { margin, MarginProps, padding, PaddingProps, styleFn } from 'styled-system'

import { backArrowIcon } from 'assets/images'

import { getColor, styles } from 'services/theme'

import { Icon, Text as TextUI } from 'components/ui'

type ContainerProps = MarginProps

export const Container = styled.View<ContainerProps>`
  height: 78px;
  border-radius: 4px;
  background-color: ${getColor('settings.profileCard.container.bg')};

  ${margin}
  ${styles.shadowComposite}
`

type ContentProps = PaddingProps

export const Content = styled(TouchableOpacity).attrs((props) => ({
  activeOpacity: 0.7,
  containerStyle: {
    flex: 1,
    ...padding(props),
  },
}))<ContentProps>`
  flex: 1;
  flex-direction: row;
  align-items: center;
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
