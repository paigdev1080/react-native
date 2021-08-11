import React, { useEffect, useMemo, useState } from 'react'
import Modal from 'react-native-modal'
import Video from 'react-native-video'

import { ChatAttachmentKind } from 'constants/enums'

import { useAttachmentContent } from 'services/data'
import { SafeAreaView } from 'services/safeArea'

import { Column } from 'components/ui'

import { CoverView, Image, Styles } from './styles'

type Props = {
  attachment?: Api.ChatAttachment
  visible?: boolean
  onHide?: () => void
}

function AttachmentModal({ attachment, visible, onHide }: Props) {
  const [coverPresented, setCoverPresented] = useState(true)

  const filename = useAttachmentContent(attachment)
  const content = useMemo(() => {
    if (!filename) return undefined

    switch (attachment?.kind) {
      case ChatAttachmentKind.Animation:
      case ChatAttachmentKind.Image:
        return <Image resizeMode={Image.resizeMode.contain} source={{ uri: filename }} />
      case ChatAttachmentKind.Video:
        return (
          <Video
            source={{ uri: filename }}
            style={Styles.video}
            controls
            onLoad={() => {
              setCoverPresented(false)
            }}
          />
        )
      default:
        return undefined
    }
  }, [attachment, filename])

  useEffect(() => {
    if (!visible) {
      setCoverPresented(true)
    }
  }, [visible])

  return (
    <Modal
      isVisible={visible}
      style={Styles.modal}
      swipeDirection={['down', 'up']}
      onBackButtonPress={onHide}
      onSwipeComplete={onHide}
    >
      <SafeAreaView bottom top>
        <Column stretch>{content}</Column>
      </SafeAreaView>
      {coverPresented && <CoverView onPress={onHide} />}
    </Modal>
  )
}

export default AttachmentModal
