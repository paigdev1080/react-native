import React, { ElementRef, useCallback, useMemo, useRef, useState } from 'react'
import { pick } from '@styled-system/props'
import { MarginProps, PaddingProps } from 'styled-system'

import { arrowIncomingIcon, arrowOutgoingIcon, cameraFilledIcon, galleryIcon } from 'assets/images'

import { useScopedI18n } from 'services/i18n'

import { ActionSheet, Icon, Row } from 'components/ui'

import { Button } from './styles'

enum Action {
  Camera,
  RequestCoins,
  SendAttachment,
  SendCoins,
}

enum CameraType {
  Photo,
  Video,
}

type ActionOptions = {
  cameraType?: CameraType
}

type Props = MarginProps &
  PaddingProps & {
    transactionsDisabled?: boolean
    onAction?: (action: Action, options?: ActionOptions) => void
  }

function MessageApplications({ transactionsDisabled, onAction, ...rest }: Props) {
  const actionSheetRef = useRef<ElementRef<typeof ActionSheet>>(null)
  const [pressedAction, setPressedAction] = useState<Action | undefined>(undefined)

  const s = useScopedI18n('block.messageApplications')

  const cameraOptions = useMemo(
    () => [
      {
        label: s('cameraActionSheet.option.photo'),
        onPress: () => {
          onAction?.(Action.Camera, { cameraType: CameraType.Photo })
        },
      },
      {
        label: s('cameraActionSheet.option.video'),
        onPress: () => {
          onAction?.(Action.Camera, { cameraType: CameraType.Video })
        },
      },
    ],
    [s, onAction],
  )

  const handlePressIn = useCallback(
    (action: Action) => () => {
      setPressedAction(action)
    },
    [],
  )

  const handlePressOut = useCallback(() => {
    setPressedAction(undefined)
  }, [])

  const handlePress = useCallback(
    (action: Action) => () => {
      if (action === Action.Camera) {
        actionSheetRef.current?.show()
        return
      }

      onAction?.(action)
    },
    [onAction],
  )

  const tintColor = useCallback(
    (action: Action) => (action === pressedAction ? 'genericPrimary' : 'genericControlPale'),
    [pressedAction],
  )

  return (
    <Row {...pick(rest)} height={58}>
      <Button
        onPress={handlePress(Action.Camera)}
        onPressIn={handlePressIn(Action.Camera)}
        onPressOut={handlePressOut}
      >
        <Icon
          glyph={cameraFilledIcon}
          height={24}
          tintColor={tintColor(Action.Camera)}
          width={25}
        />
      </Button>

      <Button
        onPress={handlePress(Action.SendAttachment)}
        onPressIn={handlePressIn(Action.SendAttachment)}
        onPressOut={handlePressOut}
      >
        <Icon glyph={galleryIcon} size={18} tintColor={tintColor(Action.SendAttachment)} />
      </Button>

      {!transactionsDisabled && (
        <>
          <Button
            onPress={handlePress(Action.SendCoins)}
            onPressIn={handlePressIn(Action.SendCoins)}
            onPressOut={handlePressOut}
          >
            <Icon glyph={arrowOutgoingIcon} size={25} tintColor={tintColor(Action.SendCoins)} />
          </Button>

          <Button
            onPress={handlePress(Action.RequestCoins)}
            onPressIn={handlePressIn(Action.RequestCoins)}
            onPressOut={handlePressOut}
          >
            <Icon glyph={arrowIncomingIcon} size={25} tintColor={tintColor(Action.RequestCoins)} />
          </Button>
        </>
      )}

      <ActionSheet
        options={cameraOptions}
        ref={actionSheetRef}
        title={s('cameraActionSheet.title')}
      />
    </Row>
  )
}

MessageApplications.Action = Action
MessageApplications.CameraType = CameraType

export default MessageApplications
