import React, { useCallback } from 'react'
import { Share, TouchableOpacity } from 'react-native'
import Clipboard from '@react-native-clipboard/clipboard'
import { pick } from '@styled-system/props'
import { MarginProps } from 'styled-system'

import { copyIcon, shareIcon } from 'assets/images'

import { showSuccess } from 'services/toast'

import { Column, Icon, Row, Text } from 'components/ui'

import { ButtonContainer, Content } from './styles'

type Props = MarginProps & {
  channelInfo?: Partial<Api.ChatChannel>
  onShare?: () => void
}

function ChannelInviteLink({ channelInfo, onShare, ...rest }: Props) {
  const handleCopy = useCallback(() => {
    console.log({ channelInfo })
    if (!channelInfo?.name) return

    Clipboard.setString(channelInfo.name)
    showSuccess({ title: 'Success', message: 'Channel link copied' })
  }, [channelInfo])

  const handleShare = useCallback(async () => {
    try {
      const result = await Share.share({
        message: `Join ${channelInfo?.name}`, // TODO: ...
      })
      if (result.action === Share.sharedAction) {
        if (result.activityType) {
          // shared with activity type of result.activityType
        } else {
          // shared
        }
        onShare?.()
      } else if (result.action === Share.dismissedAction) {
        // dismissed
      }
    } catch {
      //
    }
  }, [channelInfo, onShare])

  return (
    <Column {...pick(rest)}>
      <Text fontSize={2} mb={5} bold>
        Invite Link
      </Text>
      <Content>
        <Text fontSize={0}>{channelInfo?.name}</Text>
      </Content>
      <Row mt={3}>
        <ButtonContainer mr={4} px={4} py={3} width="49%" tertiary>
          <TouchableOpacity style={{ flexDirection: 'row' }} onPress={handleCopy}>
            <Icon glyph={copyIcon} mr={3} size={18} />
            <Text color="textContrast">Copy</Text>
          </TouchableOpacity>
        </ButtonContainer>

        <ButtonContainer px={4} py={3} width="49%" tertiary>
          <TouchableOpacity style={{ flexDirection: 'row' }} onPress={handleShare}>
            <Icon glyph={shareIcon} mr={3} size={18} />
            <Text color="textContrast">Share</Text>
          </TouchableOpacity>
        </ButtonContainer>
      </Row>
    </Column>
  )
}

export default ChannelInviteLink
