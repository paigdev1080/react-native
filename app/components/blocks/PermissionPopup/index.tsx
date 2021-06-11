import React, { useCallback } from 'react'

import noop from 'lodash/noop'

import { useScopedI18n } from 'services/i18n'

import { Image, Popup, Text } from 'components/ui'

import { CONFIRM_HASH, IMAGE_HASH, INFO_HASH, TITLE_HASH, TYPE_HASH } from './constants'
import { CancelButton, ConfirmButton } from './styles'

type Props = {
  type: TYPE_HASH.CAMERA | TYPE_HASH.IMAGE_LIBRARY | TYPE_HASH.MICROPHONE
  visible?: boolean
  onClose?: (result?: boolean) => void
}

function PermissionPopup({ type, visible, onClose }: Props) {
  const s = useScopedI18n('block.permissionPopup')

  const handleButtonPress = useCallback(
    (result) => () => {
      if (onClose) {
        onClose(result)
      }
    },
    [onClose],
  )

  return (
    <Popup pb={6} pt={8} px={6} visible={visible} width={320} onClose={onClose}>
      {IMAGE_HASH[type] && <Image {...IMAGE_HASH[type]} mb={6} />}
      <Text fontSize={2} numberOfLines={1}>
        {s(TITLE_HASH[type])}
      </Text>
      <Text mt={3} numberOfLines={3} alignCenter secondary>
        {s(INFO_HASH[type])}
      </Text>
      <ConfirmButton mt={8} title={s(CONFIRM_HASH[type])} onPress={handleButtonPress(true)} />
      <CancelButton mt={2} onPress={handleButtonPress(false)}>
        <Text color="control.primary" fontSize={1} numberOfLines={1} bold secondary>
          {s('button.later')}
        </Text>
      </CancelButton>
    </Popup>
  )
}

PermissionPopup.defaultProps = {
  visible: false,
  onClose: noop,
}

PermissionPopup.TYPE = TYPE_HASH

export default PermissionPopup
