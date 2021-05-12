import React, { forwardRef, useCallback, useImperativeHandle, useRef, useState } from 'react'
import { Keyboard, useWindowDimensions } from 'react-native'
import { BottomSheetBackdrop, BottomSheetModal, BottomSheetScrollView } from '@gorhom/bottom-sheet'

import { crossCircled2Icon } from 'assets/images'

import { SafeAreaView } from 'services/safeArea'

import { Column } from 'components/ui/View'

import { Background, CloseContainer, ContentHolder } from './styles'

import Icon from '../Icon'
import Text from '../Text'

type Ref = {
  hide: () => void
  show: () => void
}

type Props = {
  backdropOpacity?: number
  backgroundBorderRadius?: number | string
  children: JSX.Element | JSX.Element[]
  title?: string
  hideHeader?: boolean
  onClose?: () => void
  onBeforeClose?: () => void
  onBeforeOpen?: () => void
}

const ANIMATION_DURATION = 350

const BottomSheet = forwardRef<Ref, Props>(
  (
    {
      backdropOpacity = 0.5,
      backgroundBorderRadius,
      children,
      title = '',
      hideHeader = false,
      onClose,
      onBeforeClose,
      onBeforeOpen,
    },
    ref,
  ) => {
    const sheetRef = useRef<any>(null)
    const [endSnapPoint, setEndSnapPoint] = useState(0)
    const { height: wHeight } = useWindowDimensions()

    const show = useCallback(() => {
      sheetRef?.current?.present()
      Keyboard.dismiss()
    }, [])

    const hide = useCallback(() => {
      sheetRef?.current?.close()
    }, [])

    const handleChange = useCallback(
      (index: number) => {
        if (index === -1) onClose?.()
      },
      [onClose],
    )

    const handleAnimate = useCallback(
      (fromIndex: number, toIndex: number) => {
        if (fromIndex <= 0 && toIndex > 0) onBeforeOpen?.()
        if (fromIndex >= 1 && toIndex < 1) onBeforeClose?.()
      },
      [onBeforeOpen, onBeforeClose],
    )

    const renderHeader = useCallback(() => {
      if (hideHeader) return null

      return (
        <Column height={54} alignCenter justifyCenter>
          <Text fontSize={3} semiBold>
            {title}
          </Text>

          <CloseContainer mr={5} mt={5} onPress={hide}>
            <Icon glyph={crossCircled2Icon} size={20} />
          </CloseContainer>
        </Column>
      )
    }, [title, hide, hideHeader])

    const renderBackground = useCallback(
      (props) => <Background {...props} borderRadius={backgroundBorderRadius} />,
      [backgroundBorderRadius],
    )

    const contentEl = (
      <SafeAreaView>
        <Column>{children}</Column>
      </SafeAreaView>
    )

    const handleContentLayout = useCallback(
      (event) => {
        setEndSnapPoint(Math.min(event.nativeEvent.layout.height, wHeight * 0.87))
      },
      [wHeight],
    )

    useImperativeHandle(ref, () => ({ show, hide }), [show, hide])

    return (
      <>
        <BottomSheetModal
          animationDuration={ANIMATION_DURATION}
          backdropComponent={(props) => (
            <BottomSheetBackdrop {...props} opacity={backdropOpacity} />
          )}
          backgroundComponent={renderBackground}
          handleComponent={renderHeader}
          ref={sheetRef}
          snapPoints={[endSnapPoint]}
          onAnimate={handleAnimate}
          onChange={handleChange}
        >
          <BottomSheetScrollView>{contentEl}</BottomSheetScrollView>
        </BottomSheetModal>

        <ContentHolder onLayout={handleContentLayout}>{contentEl}</ContentHolder>
      </>
    )
  },
)

export default BottomSheet
