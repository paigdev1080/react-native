import styled from 'styled-components/native'

import { chevronRightIcon } from 'assets/images'

import { getColor, getSpace } from 'services/theme'

import { Icon } from 'components/ui'

export const Container = styled.TouchableOpacity.attrs({
  activeOpacity: 0.7,
})`
  flex-direction: row;
  align-items: center;
  justify-content: space-between;
  height: 56px;
  padding: 0 ${getSpace(5)}px;
  border: solid 1px ${getColor('borderUltraLight')};
  border-radius: 4px;
`

export const ChevronIcon = styled(Icon).attrs((props) => ({
  glyph: chevronRightIcon,
  width: 9,
  height: 16,
  tintColor: getColor('textPrimary')(props),
}))``
