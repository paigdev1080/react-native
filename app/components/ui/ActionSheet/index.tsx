import React, {
  forwardRef,
  useCallback,
  useImperativeHandle,
  useMemo,
  useRef,
  useState,
} from 'react'
import { Keyboard } from 'react-native'
import { BottomSheetBackdrop, BottomSheetModal, BottomSheetScrollView } from '@gorhom/bottom-sheet'

import delay from 'lodash/delay'
import map from 'lodash/map'

import { SafeAreaView } from 'services/safeArea'

import Text from 'components/ui/Text'
import { Column } from 'components/ui/View'

import OptionItem from './Item'
import { Background, ContentHolder, Header } from './styles'
import { Option } from './types'

type Ref = {
  show: () => void
}

type Props = {
  options: Option[]
  title: string
}

const ANIMATION_DURATION = 350

const ActionSheet = forwardRef<Ref, Props>(({ title, options }, ref) => {
  const sheetRef = useRef<BottomSheetModal>(null)
  const [endSnapPoint, setEndSnapPoint] = useState(0)

  const show = useCallback(() => {
    sheetRef?.current?.present()
    Keyboard.dismiss()
  }, [])

  const oneHundredPercentHide = useCallback(() => {
    sheetRef.current?.close()
  }, [])

  const hideForSure = useCallback(() => {
    oneHundredPercentHide()
  }, [oneHundredPercentHide])

  const hide = useCallback(() => {
    hideForSure()
  }, [hideForSure])

  const handleOptionPress = useCallback(
    (option: Option) => () => {
      hide()

      if (option.onPress) {
        // THE HELL ???!?!?!?!
        delay(option.onPress, ANIMATION_DURATION)
      }
    },
    [hide],
  )

  useImperativeHandle(ref, () => ({ show }), [show])

  const renderHeader = useCallback(
    () => (
      <Header>
        <Text fontSize={2} numberOfLines={1} semiBold>
          {title}
        </Text>
      </Header>
    ),
    [title],
  )

  const renderBackground = useCallback((props) => <Background {...props} />, [])

  const renderOption = useCallback(
    (optionItem, index) => (
      <OptionItem key={index} option={optionItem} onPress={handleOptionPress(optionItem)} />
    ),
    [handleOptionPress],
  )

  const optionListEl = useMemo(() => map(options, renderOption), [options, renderOption])

  const contentEl = (
    <Column py={4}>
      <SafeAreaView bottom>{optionListEl}</SafeAreaView>
    </Column>
  )

  const handleContentLayout = useCallback((event) => {
    setEndSnapPoint(event.nativeEvent.layout.height)
  }, [])

  return (
    <>
      <BottomSheetModal
        animationDuration={ANIMATION_DURATION}
        backdropComponent={(props) => <BottomSheetBackdrop {...props} opacity={0.5} />}
        backgroundComponent={renderBackground}
        handleComponent={renderHeader}
        ref={sheetRef}
        snapPoints={[endSnapPoint]}
      >
        <BottomSheetScrollView>{contentEl}</BottomSheetScrollView>
      </BottomSheetModal>

      <ContentHolder onLayout={handleContentLayout}>{contentEl}</ContentHolder>
    </>
  )
})

export default ActionSheet
