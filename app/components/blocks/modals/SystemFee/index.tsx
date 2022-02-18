import React from 'react'
import numeral from 'numeral'
import Modal from 'react-native-modal'

import { SYSTEM_FEE } from 'constants/values'

import { useSafeAreaInsets } from 'services/safeArea'

import { Column, Text } from 'components/ui'

import { Content, Handle, Styles } from './styles'

type Props = {
  visible?: boolean
  onHide?: () => void
}

function SystemFeeModal({ visible, onHide }: Props) {
  const insets = useSafeAreaInsets()

  return (
    <Modal
      backdropOpacity={0.5}
      isVisible={visible}
      style={Styles.modal}
      swipeDirection="down"
      avoidKeyboard
      useNativeDriver
      onBackdropPress={onHide}
      onSwipeComplete={onHide}
    >
      <Handle />
      <Content pb={insets?.bottom}>
        <Column>
          <Text fontSize={2} alignCenter semiBold>
            SappChat Fee: {numeral(SYSTEM_FEE).format('0%')}
          </Text>
          <Text color="textDustyGrey" mt={5}>
            We take this fee to let SappChat platform function and support our development efforts
          </Text>
        </Column>
      </Content>
    </Modal>
  )
}

SystemFeeModal.defaultProps = {
  visible: false,
  onHide: undefined,
}

export default SystemFeeModal
