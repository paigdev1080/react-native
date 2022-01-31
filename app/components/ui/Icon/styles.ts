import styled from 'styled-components/native'

import Image from 'components/ui/Image'

export const Container = styled(Image).attrs({
  resizeMode: Image.resizeMode.contain,
})`
  max-width: 100%;
`
