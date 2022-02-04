import React, { useCallback, useEffect, useState } from 'react'

import { chevronRightIcon } from 'assets/images'

import Utils from 'utils'

import { FABContainer } from 'screens/Chat/styles'

import CustomPhotoPicker from 'components/blocks/CustomPhotoPicker'
import { Column, GradientButton, Icon, Row } from 'components/ui'

import { Divider, TextControl } from './styles'

type Props = {
  onFinish?: (data: App.ChannelCreateData) => void
}

function CreateChannelScreen({ onFinish }: Props) {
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

  // TODO: unbelievably bad layout. should be rewritten
  return (
    <Column pt={4} stretch>
      <Row mb={4} px={5} alignCenter>
        <CustomPhotoPicker previewPhoto={fileURI} size={56} onChange={handlePhotoChange} />
        <TextControl
          autoCapitalize="none"
          autoCorrect={false}
          border="1px solid #e6e6e6"
          borderRadius={10}
          height={46}
          ml={5}
          pb={4}
          pl={4}
          placeholder="Enter channel name"
          pt={4}
          value={name}
          onChangeText={setName}
        />
      </Row>
      <Divider border=".5px solid #e8e8e8" mx={5} my={2} />
      <Row>
        <TextControl
          autoCapitalize="none"
          autoCorrect={false}
          border="1px solid #e6e6e6"
          borderRadius={10}
          height={46}
          left={16}
          pb={4}
          pl={4}
          placeholder="Description (optional)"
          position="absolute"
          pt={4}
          right={5}
          top={16}
          value={description}
          onChangeText={setDescription}
        />
      </Row>
      <FABContainer bottom={9} right={5}>
        <GradientButton
          disabled={!name || name.length < 4}
          icon={({ tintColor }) => (
            <Icon glyph={chevronRightIcon} size={17} tintColor={tintColor} />
          )}
          secondary={false}
          onPress={handleFinish}
        />
      </FABContainer>
    </Column>
  )
}

export default CreateChannelScreen
