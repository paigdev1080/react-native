import { css, DefaultTheme } from 'styled-components/native'
import { compose, styleFn, system } from 'styled-system'

import isString from 'lodash/isString'
import join from 'lodash/join'
import pick from 'lodash/pick'

import { invokeForPlatform } from 'services/picking'

import { getLineHeight, getShadow } from './helpers'

interface FontFamilyOptions {
  secondary?: boolean
  bold?: boolean
  light?: boolean
  medium?: boolean
  semiBold?: boolean
}

const mapProps = (mapper) => (func) => (props) => func(mapper(props))

export const fontFamily: styleFn = ({
  secondary,
  bold,
  light,
  medium,
  semiBold,
}: FontFamilyOptions = {}) => ({ theme }: { theme: DefaultTheme }) => {
  let group: string
  let groupStyle: Record<string, string>
  let style: string | null
  let separator: string

  if (secondary) {
    group = theme.typography.group.secondary
    groupStyle = theme.typography.style.secondary
    separator = theme.typography?.separator?.secondary
  } else {
    group = theme.typography?.group?.primary
    groupStyle = theme.typography?.style?.primary
    separator = theme.typography?.separator?.primary
  }

  if (groupStyle?.bold && bold) {
    style = groupStyle.bold
  } else if (groupStyle?.semiBold && semiBold) {
    style = groupStyle.semiBold
  } else if (groupStyle?.medium && medium) {
    style = groupStyle.medium
  } else if (groupStyle?.light && light) {
    style = groupStyle.light
  } else if (groupStyle?.regular) {
    style = groupStyle.regular
  } else {
    style = null
  }

  if (!group || !style || !separator) {
    return undefined
  }

  return css`
    font-family: ${join([group, style], separator)};
  `
}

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

export const lineHeight: styleFn = ({ fontSize, lineHeight: lineHeightProp, theme }) => {
  const themeValue: number | string = lineHeightProp || fontSize || 0
  const value = isString(themeValue) ? themeValue : getLineHeight(themeValue)({ theme })

  if (!value) {
    return null
  }

  return css`
    line-height: ${value}px;
  `
}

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
