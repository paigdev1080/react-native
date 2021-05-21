import React from 'react'
import Modal from 'react-native-modal'

import { SafeAreaView } from 'services/safeArea'

import { Column } from 'components/ui'

import { Image } from './styles'

type Props = {
  url?: string
  visible?: boolean
  onHide?: () => void
}

function ImageModal({ url, visible, onHide }: Props) {
  return (
    <Modal
      isVisible={visible}
      style={{ margin: 0 }}
      swipeDirection="down"
      onBackButtonPress={onHide}
      onSwipeComplete={onHide}
    >
      <SafeAreaView bottom top>
        <Column stretch>
          <Image image={url} resizeMode={Image.resizeMode.contain} />
        </Column>
      </SafeAreaView>
    </Modal>
  )
}

export default ImageModal
