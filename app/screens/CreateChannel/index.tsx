import React, { useState } from 'react'
import { Image } from 'react-native'

import { chevronRightIcon, groupPictureIcon } from 'assets/images'

import { FABContainer } from 'screens/Chat/styles'

import { Column, GradientButton, Icon, Row } from 'components/ui'

import { Divider, TextControl, UploadPictureBtn } from './styles'

type Props = {
  onSetDescription: any
}

function CreateChannelScreen({ onSetDescription }: Props) {
  const onUploadPicture = () => {}

  const [channelName, setChannelName] = useState(undefined) as any
  const [description, setDescription] = useState(undefined) as any

  const handlePress = () => {
    if (channelName?.length >= 4) {
      onSetDescription?.(channelName)
    }
  }

  return (
    <Column stretch>
      <Row mb={24}>
        <UploadPictureBtn pl={16} pt={16} onPress={onUploadPicture}>
          <Image
            resizeMode="contain"
            source={groupPictureIcon}
            style={{ marginRight: 16, width: 56, height: 56 }}
          />
        </UploadPictureBtn>
        <TextControl
          autoCapitalize="none"
          autoCorrect={false}
          border="1px solid #e6e6e6"
          borderRadius={10}
          height={46}
          left={56 + 32}
          pb={4}
          pl={4}
          placeholder="Enter channel name"
          position="absolute"
          pt={4}
          right={5}
          top={16 + 4}
          value={channelName}
          onChangeText={setChannelName}
        />
      </Row>
      <Divider border=".5px solid #e8e8e8" mb={5} ml={16} mr={16} />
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
          placeholder="Descriptional (optional)"
          position="absolute"
          pt={4}
          right={5}
          top={16}
          value={description}
          onChangeText={setDescription}
        />
      </Row>
      <FABContainer bottom={6} right={5}>
        <GradientButton
          disabled={!(channelName && channelName.length >= 4)}
          icon={({ tintColor }) => (
            <Icon glyph={chevronRightIcon} size={17} tintColor={tintColor} />
          )}
          secondary={false}
          onPress={handlePress}
        />
      </FABContainer>
    </Column>
  )
}
export default CreateChannelScreen
