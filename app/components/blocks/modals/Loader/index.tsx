import React from 'react'
import Modal from 'react-native-modal'

import { Text } from 'components/ui'

import Styles, { ActivityIndicator, Content } from './styles'

type Props = {
  title?: string
  visible?: boolean
  onHide?: () => void
}

function LoaderModal({ title, visible, onHide }: Props) {
  return (
    <Modal
      backdropOpacity={0.5}
      isVisible={visible}
      style={Styles.modal}
      useNativeDriver
      onSwipeComplete={onHide}
    >
      <Content>
        <ActivityIndicator />
        <Text mt={4} semiBold>
          {title ?? 'Please wait'}
        </Text>
      </Content>
    </Modal>
  )
}

export default LoaderModal
