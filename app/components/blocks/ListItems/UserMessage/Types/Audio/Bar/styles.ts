import { themeGet } from '@styled-system/theme-get'
import styled, { css } from 'styled-components/native'
import { styleFn, width, WidthProps } from 'styled-system'

type TrackProps = WidthProps & {
  incoming?: boolean
}

const trackIncomingCss: styleFn = ({ incoming }) =>
  incoming &&
  css`
    background-color: ${themeGet('colors.accent')}10;
  `

export const Track = styled.View<TrackProps>`
  position: absolute;
  top: 0;
  bottom: 0;
  width: 100%;
  border-radius: 9999px;
  background-color: ${themeGet('colors.textContrast')}40;

  ${width}

  ${trackIncomingCss}
`

type ProgressTrackProps = WidthProps & {
  incoming?: boolean
}

const progressTrackIncomingCss: styleFn = ({ incoming }) =>
  incoming &&
  css`
    background-color: ${themeGet('colors.accent')};
  `

export const ProgressTrack = styled(Track)<ProgressTrackProps>`
  background-color: ${themeGet('colors.textContrast')};

  ${progressTrackIncomingCss}
`
