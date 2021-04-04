import styled from 'styled-components/native'

import noop from 'lodash/noop'

import { getColor, ThemeProps } from 'services/theme'

type Props = ThemeProps & {
  refreshing?: boolean
  onRefresh?: () => void
}

const RefreshControl = styled.RefreshControl.attrs((props) => ({
  colors: [getColor('genericPrimary')(props)],
  tintColor: getColor('genericPrimary')(props),
}))<Props>``

RefreshControl.defaultProps = {
  refreshing: false,
  onRefresh: noop,
}

export default RefreshControl
