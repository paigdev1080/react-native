import React from 'react'
import Modal from 'react-native-modal'
import Video from 'react-native-video'

import { SafeAreaView } from 'services/safeArea'

import { Column } from 'components/ui'

type Props = {
  url?: string
  visible?: boolean
  onHide?: () => void
}

function VideoModal({ url, visible, onHide }: Props) {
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
          <Video
            source={{ uri: url }}
            style={{
              backgroundColor: 'transparent',
              position: 'absolute',
              top: 0,
              left: 0,
              bottom: 0,
              right: 0,
            }}
            controls
          />
        </Column>
      </SafeAreaView>
    </Modal>
  )
}

export default VideoModal
