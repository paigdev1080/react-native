/* eslint no-underscore-dangle: 0 */

import { themeGet } from '@styled-system/theme-get'
import { DefaultTheme } from 'styled-components'
import { mapToTheme as theme } from 'styled-map'

import get from 'lodash/get'
import isNumber from 'lodash/isNumber'

export type ThemeProps = {
  [prop: string]: unknown
  theme: DefaultTheme
}

type Key = string | number

type Mapper = (props: ThemeProps) => ThemeProps

const px = (n: number | string) => (isNumber(n) && n !== 0 ? `${n}px` : n)

export const getPx = (n: number | string, scale: number) => px(get(scale, n))

export const mapProps =
  (mapper: Mapper) => (func: (props: ThemeProps) => unknown) => (props: ThemeProps) =>
    func(mapper(props))

export const mapToTheme = (key: Key, propName?: Key) => (props: ThemeProps) =>
  propName ? theme(String(propName), String(key))(props)(props) : theme(String(key))(props)(props)

export const getColor = (key: Key) => themeGet(`colors.${key}`)

export const getShadow = (key: Key) => themeGet(`shadows.${key}`)

export const getSpace = (key: Key) => themeGet(`space.${key}`)
