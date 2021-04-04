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
import { TouchableOpacity } from 'react-native-gesture-handler'

import delay from 'lodash/delay'
import map from 'lodash/map'

import { crossCircledIcon } from 'assets/images'

import { SafeAreaView } from 'services/safeArea'

import Icon from 'components/ui/Icon'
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

  const hide = useCallback(() => {
    sheetRef?.current?.close()
  }, [])

  const handleClosePress = useCallback(() => {
    hide()
  }, [hide])

  const handleOptionPress = useCallback(
    (option: Option) => () => {
      hide()

      if (option.onPress) {
        delay(option.onPress, ANIMATION_DURATION)
      }
    },
    [hide],
  )

  useImperativeHandle(ref, () => ({ show }), [show])

  const renderHeader = useCallback(
    () => (
      <Header>
        <TouchableOpacity onPress={handleClosePress}>
          <Icon glyph={crossCircledIcon} size={22} tintColor="genericPrimary" />
        </TouchableOpacity>

        <Text fontSize={2} ml={5} numberOfLines={1} bold>
          {title}
        </Text>
      </Header>
    ),
    [title, handleClosePress],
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
