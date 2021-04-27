import { Dimensions, Platform } from 'react-native'
import { isIphoneX } from 'react-native-iphone-x-helper'
import { FlattenSimpleInterpolation } from 'styled-components'

import find from 'lodash/find'
import isNil from 'lodash/isNil'
import negate from 'lodash/negate'

const screen = Dimensions.get('screen')

export function getPlatformOS() {
  return Platform.OS
}

function isSmallPhone() {
  return screen.height <= 568
}

export function getPlatformGroup() {
  if (isIphoneX()) return 'iPhoneX'
  if (isSmallPhone()) return 'smallPhone'

  return 'notIPhoneX'
}

export function invokeLazily(fn: (...args: any[]) => () => any) {
  return (...args: any[]) => {
    const actionToInvoke = fn(...args)

    if (!actionToInvoke) {
      return null
    }

    return actionToInvoke()
  }
}

type Option =
  | string
  | number
  | boolean
  | symbol
  | FlattenSimpleInterpolation
  | Record<string, unknown>

interface PlatformOptions {
  ios?: Option
  android?: Option
  iPhoneX?: Option
  smallPhone?: Option
  notIPhoneX?: Option
  default?: Option
}

export function forPlatform(options: PlatformOptions, fallback?: Option) {
  const OSKey = getPlatformOS()
  const groupKey = getPlatformGroup()
  const defaultKey = 'default'

  return find([options[OSKey], options[groupKey], options[defaultKey], fallback], negate(isNil))
}

export const invokeForPlatform = invokeLazily(forPlatform)
