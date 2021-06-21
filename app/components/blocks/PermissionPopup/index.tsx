import React, { useCallback } from 'react'

import noop from 'lodash/noop'

import { useScopedI18n } from 'services/i18n'

import { ConfirmButton, OverlayCircles, Popup, Row, Text } from 'components/ui'

import { CONFIRM, DECLINE, ICON, INFO, TITLE, Type } from './constants'
import { CircleContainer } from './styles'

type Props = {
  type: Type
  visible?: boolean
  onClose?: (result: boolean) => void
}

function PermissionPopup({ type, visible, onClose }: Props) {
  const s = useScopedI18n('block.permissionPopup')

  const handleButtonPress = useCallback(
    (result: boolean) => () => {
      onClose?.(result)
    },
    [onClose],
  )

  return (
    <Popup pb={6} pt={6} px={6} visible={visible} width={320} onClose={handleButtonPress(false)}>
      {ICON[type] && (
        <CircleContainer mb={6} mt={3}>
          <OverlayCircles iconProps={ICON[type]} top={4} />
        </CircleContainer>
      )}
      <Text fontSize={3} mb={20} numberOfLines={1} semiBold>
        {s(TITLE[type])}
      </Text>
      <Text fontSize={2} mb={7} numberOfLines={3} alignCenter>
        {s(INFO[type])}
      </Text>
      <Row alignCenter>
        <ConfirmButton
          color="genericControlSecondary"
          mr={4}
          title={s(DECLINE[type])}
          secondary
          onPress={handleButtonPress(false)}
        />
        <ConfirmButton
          color="textContrast"
          title={s(CONFIRM[type])}
          tertiary
          onPress={handleButtonPress(true)}
        />
      </Row>
    </Popup>
  )
}

PermissionPopup.defaultProps = {
  visible: false,
  onClose: noop,
}

PermissionPopup.Type = Type

export default PermissionPopup
