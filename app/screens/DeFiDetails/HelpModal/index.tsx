import React from 'react'
import Modal from 'react-native-modal'

import { useSafeAreaInsets } from 'services/safeArea'

import { Content, Handle } from './styles'

type Props = {
  visible?: boolean
  onHide?: () => void
  children: React.ReactNode
}

function HelpModal({ visible, onHide, children }: Props) {
  const insets = useSafeAreaInsets()

  return (
    <Modal
      backdropOpacity={0.5}
      isVisible={visible}
      style={{ justifyContent: 'flex-end', margin: 0 }}
      swipeDirection="down"
      avoidKeyboard
      onBackdropPress={onHide}
      onSwipeComplete={onHide}
    >
      {/* <Handle /> */}
      <Content pb={insets?.bottom}>{children}</Content>
    </Modal>
  )
}

HelpModal.defaultProps = {
  visible: false,
  onHide: undefined,
}

export default HelpModal
