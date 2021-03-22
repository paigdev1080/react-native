import React, { forwardRef, useCallback, useImperativeHandle, useRef, useState } from 'react'
import { PanGestureHandler } from 'react-native-gesture-handler'
import Animated, {
  interpolate,
  runOnJS,
  useAnimatedGestureHandler,
  useAnimatedStyle,
  useSharedValue,
  withSpring,
  withTiming,
} from 'react-native-reanimated'

import { useSafeAreaInsets } from 'services/safeArea'

import {
  CONFIG,
  Config,
  OPTIONS,
  SPRING_CONFIG,
  SpringConfig,
  TIMING_CONFIG,
  TimingConfig,
} from './constants'
import { Container } from './styles'

export { ToastType, Options } from './constants'

type Props = {
  ref: Ref
  config?: Config
  springConfig?: SpringConfig
  timingConfig?: TimingConfig
  topOffset: number
}

export type Ref = {
  show: ({ type: ToastType }) => void
  hide: () => void
}

const ToastManager = forwardRef<Ref, Props>(
  ({ config, timingConfig, springConfig, topOffset }, ref) => {
    const [options, setOptions] = useState(OPTIONS)
    const [height, setHeight] = useState(0)
    const [shown, setShown] = useState(false)
    const [inProgress, setInProgress] = useState(false)
    const position = useSharedValue(0)
    const insets = useSafeAreaInsets()
    const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null)

    const animate = useCallback(
      (toValue) =>
        new Promise((resolve) => {
          position.value = withTiming(toValue, timingConfig, (ended) => {
            runOnJS(resolve)(ended)
          })
        }),
      [position, timingConfig],
    )

    const animateShow = useCallback(() => animate(1), [animate])
    const animateHide = useCallback(() => animate(0), [animate])

    const clearTimer = useCallback(() => {
      if (timerRef.current) {
        clearTimeout(timerRef.current)
      }

      timerRef.current = null
    }, [])

    const startTimer = useCallback(
      (callback) => {
        timerRef.current = setTimeout(callback, options.autoDismissAfter)
      },
      [options?.autoDismissAfter],
    )

    const hide = useCallback(async () => {
      clearTimer()
      setInProgress(true)

      const hideEnded = await animateHide()

      if (hideEnded) {
        setShown(false)
        setInProgress(false)
      }

      return hideEnded
    }, [animateHide, clearTimer])

    const show = useCallback(
      async (opts = {}) => {
        if (inProgress || shown) {
          const hideEnded = await hide()

          if (!hideEnded) {
            return
          }
        }

        const nextOptions = { ...OPTIONS, ...opts }

        setOptions(nextOptions)
        setInProgress(true)

        const showEnded = await animateShow()

        if (!showEnded) {
          return
        }

        setShown(true)
        setInProgress(false)

        if (nextOptions.autoDismiss) {
          startTimer(hide)
        }
      },
      [shown, inProgress, hide, animateShow, startTimer],
    )

    useImperativeHandle(ref, () => ({ show, hide }), [hide, show])

    const gestureHandler = useAnimatedGestureHandler({
      onActive: (evt) => {
        if (!shown || inProgress) return

        const shift = evt.translationY > 0 ? evt.translationY * 0.2 : evt.translationY
        const nextPosition = 1 + shift / 100

        position.value = nextPosition
      },

      onEnd: (evt) => {
        if (!shown || inProgress) return

        if (evt.translationY > -20) {
          position.value = withSpring(1, springConfig)
        } else {
          runOnJS(hide)()
        }
      },
    })

    const handleLayout = useCallback((evt) => {
      setHeight(evt.nativeEvent.layout.height)
    }, [])

    const renderContent = () => {
      if (!options.type) return null

      const toastComponent = config?.[options.type]

      if (!toastComponent) {
        // eslint-disable-next-line no-console
        console.error(`Type '${options.type}' does not exist. Make sure to add it to your 'config'`)
        return null
      }

      return toastComponent({
        ...options,
        hide,
        show,
      })
    }

    const style = useAnimatedStyle(() => {
      // NOTE: Sort of a hack that allows to have a dynamic toast height while calculating new layout
      const inited = position.value >= 0.01
      const hiddenValue = inited ? -height : -9999
      const openedValue = insets.top + topOffset

      const translateY = interpolate(position.value, [0, 1], [hiddenValue, openedValue])

      return {
        transform: [{ translateY }],
      }
    })

    return (
      <PanGestureHandler onGestureEvent={gestureHandler}>
        <Container as={Animated.View} style={style} onLayout={handleLayout}>
          {renderContent()}
        </Container>
      </PanGestureHandler>
    )
  },
)

ToastManager.defaultProps = {
  config: CONFIG,
  springConfig: SPRING_CONFIG,
  timingConfig: TIMING_CONFIG,
  topOffset: undefined,
}

export default ToastManager
