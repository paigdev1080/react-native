import { themeGet } from '@styled-system/theme-get'
import styled, { css } from 'styled-components/native'
import { styleFn } from 'styled-system'

import { CircularProgress } from 'components/new/ui'

type ContainerProps = {
  done?: boolean
}

const containerDoneCss: styleFn = ({ done }: ContainerProps) =>
  done &&
  css`
    background-color: ${themeGet('colors.success')};
  `

export const Container = styled.TouchableOpacity.attrs((props: ContainerProps) => ({
  activeOpacity: 0.8,
  disabled: props.done,
}))<ContainerProps>`
  width: 40px;
  aspect-ratio: 1;
  border-radius: 9999px;
  align-items: center;
  justify-content: center;
  background-color: ${themeGet('colors.text')}70;

  ${containerDoneCss}
`

export const Progress = styled(CircularProgress).attrs({
  lineCap: 'round',
  size: 40,
  width: 3,
})``
