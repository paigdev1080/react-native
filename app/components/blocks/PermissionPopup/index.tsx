import React, { useCallback } from 'react'

import noop from 'lodash/noop'

import { crossMediumIcon } from 'assets/images'

import { useScopedI18n } from 'services/i18n'

import { Icon, Popup, Row, Text } from 'components/ui'

import { CONFIRM, DECLINE, INFO, PERMISSION_TYPE, TITLE } from './constants'
import { ActionButton, CloseButton } from './styles'

type Props = {
  type: PERMISSION_TYPE.camera | PERMISSION_TYPE.imageLibrary | PERMISSION_TYPE.microphone
  visible?: boolean
  onClose?: (result?: boolean) => void
}

function PermissionPopup({ type, visible, onClose }: Props) {
  const s = useScopedI18n('block.permissionPopup')

  const handleButtonPress = useCallback(
    (result: boolean) => () => {
      if (onClose) {
        onClose(result)
      }
    },
    [onClose],
  )

  return (
    <Popup pb={6} pt={6} px={6} visible={visible} width={320} onClose={handleButtonPress(false)}>
      <CloseButton p={2} onPress={handleButtonPress(false)}>
        <Icon glyph={crossMediumIcon} size={8} tintColor="white" />
      </CloseButton>
      <Text fontSize={2} numberOfLines={1} semiBold>
        {s(TITLE[type])}
      </Text>
      <Text mt={3} numberOfLines={3} alignCenter secondary>
        {s(INFO[type])}
      </Text>
      <Row mt={8} alignCenter>
        <ActionButton
          mr={5}
          title={s(DECLINE[type])}
          secondary
          onPress={handleButtonPress(false)}
        />
        <ActionButton title={s(CONFIRM[type])} tertiary onPress={handleButtonPress(true)} />
      </Row>
    </Popup>
  )
}

PermissionPopup.defaultProps = {
  visible: false,
  onClose: noop,
}

PermissionPopup.PERMISSION_TYPE = PERMISSION_TYPE

export default PermissionPopup
