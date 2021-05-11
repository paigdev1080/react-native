import React, {
  ElementRef,
  forwardRef,
  useCallback,
  useImperativeHandle,
  useMemo,
  useRef,
  useState,
} from 'react'
import { Platform } from 'react-native'
import KeyboardSpacer from 'react-native-keyboard-spacer'

import { BottomSheet, Column } from 'components/ui'

type Ref = {
  hide: () => void
  show: () => void
}

type Props = {
  title: string
  renderContent: ({ hide }: { hide: () => void }) => JSX.Element
  onClose?: () => void
}

const GenericSheet = forwardRef<Ref, Props>(({ title, renderContent, onClose }, ref) => {
  const [opened, setOpened] = useState(false)
  const sheetRef = useRef<ElementRef<typeof BottomSheet>>(null)

  const spacer = useMemo(() => {
    if (Platform.OS === 'ios') {
      return <KeyboardSpacer />
    }

    return <></>
  }, [])

  const show = useCallback(() => {
    sheetRef?.current?.show()
  }, [])

  const hide = useCallback(() => {
    sheetRef?.current?.hide()
  }, [])

  const handleBeforeOpen = useCallback(() => {
    setOpened(true)
  }, [])

  const handleClose = useCallback(() => {
    setOpened(false)
    onClose?.()
  }, [onClose])

  useImperativeHandle(ref, () => ({ show, hide }), [show, hide])

  return (
    <>
      <BottomSheet
        ref={sheetRef}
        title={title}
        onBeforeOpen={handleBeforeOpen}
        onClose={handleClose}
      >
        <Column px={6} py={4}>
          {renderContent({ hide })}
        </Column>

        {spacer}
      </BottomSheet>
    </>
  )
})

export default GenericSheet
