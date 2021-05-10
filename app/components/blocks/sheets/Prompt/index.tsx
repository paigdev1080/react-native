import React, { ElementRef, forwardRef, useCallback, useImperativeHandle, useRef } from 'react'

import { crossCircled2Icon } from 'assets/images'

import { BottomSheet, Button, Column, Icon, Row, Text } from 'components/ui'

import { CloseContainer } from './styles'

type ButtonType = {
  title: string
  onPress?: () => void
}

type Ref = {
  hide: () => void
  show: () => void
}

type Props = {
  title: string
  message: string
  negativeButton?: ButtonType
  positiveButton?: ButtonType
  onClose?: () => void
}

const PromptSheet = forwardRef<Ref, Props>(
  ({ title, message, positiveButton, negativeButton, onClose }, ref) => {
    const sheetRef = useRef<ElementRef<typeof BottomSheet>>(null)

    const show = useCallback(() => {
      sheetRef?.current?.show()
    }, [])

    const hide = useCallback(() => {
      sheetRef?.current?.hide()
    }, [])

    const handleNegative = useCallback(() => {
      hide()
      negativeButton?.onPress?.()
    }, [negativeButton, hide])

    const handlePositive = useCallback(() => {
      hide()
      positiveButton?.onPress?.()
    }, [positiveButton, hide])

    useImperativeHandle(ref, () => ({ show, hide }), [show, hide])

    return (
      <BottomSheet ref={sheetRef} hideHeader onClose={onClose}>
        <Column height={70} alignCenter justifyCenter>
          <Text fontSize={3} semiBold>
            {title}
          </Text>

          <CloseContainer mr={5} mt={5} onPress={hide}>
            <Icon glyph={crossCircled2Icon} size={20} />
          </CloseContainer>
        </Column>

        <Column pb={5}>
          <Column px={5} alignCenter>
            <Text fontSize={2} alignCenter>
              {message}
            </Text>
          </Column>

          <Row pt={6} px={5} justifyCenter>
            {negativeButton && (
              <Button title={negativeButton.title} secondary small onPress={handleNegative} />
            )}

            {positiveButton && (
              <Button
                ml={negativeButton ? 3 : 0}
                title={positiveButton.title}
                small
                tertiary
                onPress={handlePositive}
              />
            )}
          </Row>
        </Column>
      </BottomSheet>
    )
  },
)

export default PromptSheet
