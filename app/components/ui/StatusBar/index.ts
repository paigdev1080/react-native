import styled from 'styled-components/native'

import { getColor } from 'services/theme'

type Props = {
  translucent?: boolean
}

const StatusBar = styled.StatusBar.attrs((props) => ({
  backgroundColor: getColor('statusBarBackground')(props),
}))<Props>``

StatusBar.defaultProps = {
  translucent: true,
}

export default StatusBar
