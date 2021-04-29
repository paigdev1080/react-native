import React, { forwardRef, useCallback, useImperativeHandle, useRef, useState } from 'react'
import { Keyboard, useWindowDimensions } from 'react-native'
import { BottomSheetBackdrop, BottomSheetModal, BottomSheetScrollView } from '@gorhom/bottom-sheet'
import { TouchableOpacity } from 'react-native-gesture-handler'

import { SafeAreaView } from 'services/safeArea'

import { Column } from 'components/ui/View'

import { Background, ContentHolder, Header } from './styles'

type Ref = {
  hide: () => void
  show: () => void
}

type Props = {
  backdropOpacity?: number
  backgroundBorderRadius?: number | string
  children: JSX.Element | JSX.Element[]
  hideHeader?: boolean
  onClose?: () => void
}

const ANIMATION_DURATION = 350

const BottomSheet = forwardRef<Ref, Props>(
  ({ backdropOpacity, backgroundBorderRadius, children, hideHeader, onClose }, ref) => {
    const sheetRef = useRef<BottomSheetModal>(null)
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

    useImperativeHandle(ref, () => ({ show, hide }), [show, hide])

    const renderHeader = useCallback(() => {
      if (hideHeader) return null

      return (
        <Header>
          <TouchableOpacity onPress={hide} />
        </Header>
      )
    }, [hide, hideHeader])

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
          onChange={handleChange}
        >
          <BottomSheetScrollView>{contentEl}</BottomSheetScrollView>
        </BottomSheetModal>

        <ContentHolder onLayout={handleContentLayout}>{contentEl}</ContentHolder>
      </>
    )
  },
)

BottomSheet.defaultProps = {
  backdropOpacity: 0.5,
  backgroundBorderRadius: undefined,
  hideHeader: false,
  onClose: undefined,
}

export default BottomSheet
