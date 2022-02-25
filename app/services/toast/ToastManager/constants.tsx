import React from 'react'

import Toast from './Toast'

export enum ToastType {
  Success = 'Success',
  Warning = 'Warning',
  Error = 'Error',
  Info = 'Info',
}

type ToastProps = {
  hide: () => void
  show: () => void
  [key: string]: any
}

export type Config = {
  [key in ToastType]: (props: ToastProps) => JSX.Element
}

export const CONFIG: Config = {
  [ToastType.Success]: (props) => <Toast success {...props} />,
  [ToastType.Warning]: (props) => <Toast warning {...props} />,
  [ToastType.Error]: (props) => <Toast error {...props} />,
  [ToastType.Info]: (props) => <Toast {...props} />,
}

export type TimingConfig = {
  duration: number
}

// NOTE: https://docs.swmansion.com/react-native-reanimated/docs/api/withSpring
export const TIMING_CONFIG: TimingConfig = {
  duration: 350,
}

export type SpringConfig = {
  stiffness: number
}

export const SPRING_CONFIG: SpringConfig = {
  stiffness: 80,
}

export type Options = {
  type?: ToastType
  title?: string | null
  message?: string | null
  autoDismiss?: boolean
  autoDismissAfter?: number
}

export const OPTIONS: Options = {
  type: ToastType.Success,
  title: null,
  message: null,
  autoDismiss: true,
  autoDismissAfter: 3000,
}
