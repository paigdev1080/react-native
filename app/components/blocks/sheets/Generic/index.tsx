import React, { ElementRef, forwardRef, useCallback, useImperativeHandle, useRef } from 'react'

import { SafeAreaView, useSafeAreaInsets } from 'services/safeArea'

import { KeyboardSpacer } from 'components/new/ui'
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
  const sheetRef = useRef<ElementRef<typeof BottomSheet>>(null)
  const { bottom } = useSafeAreaInsets()

  const show = useCallback(() => {
    sheetRef?.current?.show()
  }, [])

  const hide = useCallback(() => {
    sheetRef?.current?.hide()
  }, [])

  useImperativeHandle(ref, () => ({ show, hide }), [show, hide])

  return (
    <BottomSheet ref={sheetRef} title={title} onClose={onClose}>
      <SafeAreaView bottom>
        <Column px={6} py={4}>
          {renderContent({ hide })}
        </Column>
      </SafeAreaView>

      <KeyboardSpacer topSpacing={-bottom} />
    </BottomSheet>
  )
})

export default GenericSheet
