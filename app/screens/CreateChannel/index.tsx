import React, { useCallback, useEffect, useState } from 'react'

import { chevronRightIcon } from 'assets/images'

import { useScopedI18n } from 'services/i18n'

import Utils from 'utils'

import { FloatingButton, SeparationLine, TextInput } from 'components/blocks'
import CustomPhotoPicker from 'components/blocks/CustomPhotoPicker'
import { Column, Icon, Row } from 'components/ui'

type Props = {
  onFinish?: (data: App.ChannelCreateData) => void
}

function CreateChannelScreen({ onFinish }: Props) {
  const s = useScopedI18n('screen.createConversation')
  const [name, setName] = useState<string | undefined>(undefined)
  const [description, setDescription] = useState<string | undefined>(undefined)
  const [fileURI, setFileURI] = useState<string | undefined | null>(undefined)
  const [pictureFile, setPictureFile] = useState<App.File | undefined | null>(undefined)
  const [invitationToken, setInvitationToken] = useState<string | undefined>(undefined)

  useEffect(() => {
    Utils.Channel.generateInvitationToken().then(setInvitationToken)
  }, [])

  const handlePhotoChange = useCallback(async (file: App.File | null, uri?: string | null) => {
    setPictureFile(file)
    setFileURI(uri)
  }, [])

  const handleFinish = useCallback(() => {
    if (!name) return

    onFinish?.({
      name,
      description,
      fileURI,
      file: pictureFile,
      invitationToken,
    })
  }, [name, description, fileURI, invitationToken, pictureFile, onFinish])

  return (
    <Column pt={4} px={5} stretch>
      <Row alignCenter>
        <CustomPhotoPicker previewPhoto={fileURI} size={56} onChange={handlePhotoChange} />
        <TextInput
          ml={5}
          placeholder={s('form.label.channelName')}
          value={name}
          onChangeText={setName}
        />
      </Row>
      <SeparationLine my={5} />
      <Row>
        <TextInput
          placeholder={s('form.label.description')}
          value={description}
          onChangeText={setDescription}
        />
      </Row>
      <FloatingButton
        bottom={9}
        disabled={!name || name.length < 4}
        icon={({ tintColor }) => (
          <Icon glyph={chevronRightIcon} height={16} tintColor={tintColor} width={9} />
        )}
        right={5}
        onPress={handleFinish}
      />
    </Column>
  )
}

export default CreateChannelScreen
