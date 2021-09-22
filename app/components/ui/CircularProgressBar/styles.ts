import { Animated } from 'react-native'
import styled from 'styled-components/native'
import {
  borderColor,
  BorderColorProps,
  borderWidth,
  BorderWidthProps,
  height,
  HeightProps,
  width,
  WidthProps,
} from 'styled-system'

type EmptyCircleProps = BorderColorProps & BorderWidthProps & HeightProps & WidthProps

type IndicatorProps = BorderWidthProps & HeightProps & WidthProps & { barColor: string }

type CoverIndicatorProps = BorderWidthProps & HeightProps & WidthProps & { borderColor: string }

const CircleBase = styled(Animated.View)<{ width: number }>`
  ${width}
  ${height}
  ${borderWidth}

  border-radius: ${(x) => x.width / 2};
`

export const EmptyCircle = styled(CircleBase)<EmptyCircleProps>`
  ${borderColor}
  transform: rotate(-45deg);
  justify-content: center;
  align-items: center;
`
export const Indicator = styled(CircleBase)<IndicatorProps>`
  position: absolute;
  border-left-color: ${(x) => x.barColor};
  border-top-color: ${(x) => x.barColor};
  border-right-color: transparent;
  border-bottom-color: transparent;
`
export const CoverIndicator = styled(CircleBase)<CoverIndicatorProps>`
  position: absolute;
  border-left-color: ${(x) => x.borderColor};
  border-top-color: ${(x) => x.borderColor};
  border-right-color: transparent;
  border-bottom-color: transparent;
  justify-content: center;
`
