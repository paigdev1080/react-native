import { css } from 'styled-components/native'
import { compose, styleFn, system } from 'styled-system'

import pick from 'lodash/pick'

import { invokeForPlatform } from 'services/picking'

import { getShadow } from './helpers'

const mapProps = (mapper) => (func) => (props) => func(mapper(props))

export const absoluteFullSize: styleFn = (inset = 0) => css`
  position: absolute;
  left: ${inset}px;
  right: ${inset}px;
  top: ${inset}px;
  bottom: ${inset}px;
`

export const tintColor: styleFn = system({
  tintColor: {
    property: 'tintColor' as any,
    scale: 'colors',
  },
})

export const shadowColor = system({
  shadowColor: {
    property: 'shadowColor' as any,
    scale: 'colors',
  },
})

export const shadowRadius = system({
  shadowRadius: {
    property: 'shadowRadius' as any,
    scale: 'radii',
  },
})

export const shadowOffset = system({
  shadowOffset: true,
})

export const shadowOpacity = system({
  shadowOpacity: true,
})

export const elevation = system({
  elevation: true,
})

export const shadowComposite = mapProps((props) => {
  const shadowProps = getShadow(props.shadow)(props)
  const platformShadowProps = invokeForPlatform({
    ios: () => pick(shadowProps, 'shadowColor', 'shadowOffset', 'shadowOpacity', 'shadowRadius'),
    android: () => pick(shadowProps, 'shadowColor', 'elevation'),
  })

  return {
    ...platformShadowProps,
    ...props,
  }
})(compose(shadowColor, shadowOffset, shadowRadius, shadowOpacity, elevation))
