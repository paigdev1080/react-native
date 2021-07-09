import styled, { css } from 'styled-components/native'
import { margin, MarginProps, styleFn } from 'styled-system'

import { getColor } from 'services/theme'

const THUMB_SIZE = 6
const TRACK_HEIGHT = 3

export type ContainerProps = MarginProps & {
  height?: number
}
type ThumbProps = {
  position?: number
}
type ProgressTrackProps = {
  width?: number
}

const containerHeightCss: styleFn = ({ height }) =>
  height &&
  css`
    min-height: ${height}px;
  `

export const Container = styled.View<ContainerProps>`
  flex-direction: row;
  align-items: center;
  width: 100%;

  ${margin}
  ${containerHeightCss}
`

const thumbPositionCss: styleFn = ({ position }) => css`
  left: ${(position || 0) - THUMB_SIZE / 2}px;
`

export const Thumb = styled.View.attrs({ pointerEvents: 'none' })<ThumbProps>`
  position: absolute;
  width: ${THUMB_SIZE}px;
  height: ${THUMB_SIZE}px;
  border-radius: ${THUMB_SIZE / 2}px;
  background-color: ${getColor('ui.audioBar.active')};

  ${thumbPositionCss}
`

export const Track = styled.View.attrs({ pointerEvents: 'none' })`
  position: absolute;
  height: ${TRACK_HEIGHT}px;
  width: 100%;
  border-radius: ${TRACK_HEIGHT / 2}px;
  background-color: ${getColor('ui.audioBar.background')};
`

const progressTrackWidthCss: styleFn = ({ width }) => css`
  width: ${width ?? 0}px;
`

export const ProgressTrack = styled(Track).attrs({ pointerEvents: 'none' })<ProgressTrackProps>`
  left: 0;
  background-color: ${getColor('ui.audioBar.active')};

  ${progressTrackWidthCss}
`
