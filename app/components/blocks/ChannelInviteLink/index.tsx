import React, { useCallback, useMemo, useState } from 'react'
import { Share } from 'react-native'
import Clipboard from '@react-native-clipboard/clipboard'
import { pick } from '@styled-system/props'
import { MarginProps, PaddingProps } from 'styled-system'

import { copyIcon, shareIcon } from 'assets/images'
import ThreeDotsImage from 'assets/images/threeDots.svg'

import { showSuccess } from 'services/toast'

import Utils from 'utils'

import { ChannelLinkQRCodeModal } from 'components/blocks/modals'
import { Column, Icon, Row, Text } from 'components/ui'

import { ActionButton, ButtonContainer, Content } from './styles'

type Props = MarginProps &
  PaddingProps & {
    channelInfo?: Partial<Api.ChatChannel>
    invitationToken?: string
  }

// TODO: localize
function ChannelInviteLink({ channelInfo, invitationToken, ...rest }: Props) {
  const [modalVisible, setModalVisible] = useState(false)

  const link = useMemo(() => {
    const token = invitationToken ?? channelInfo?.invitationToken?.token
    if (!token) return undefined

    return Utils.Channel.invitationUniversalLink(token)
  }, [channelInfo, invitationToken])

  const handleCopy = useCallback(() => {
    if (!link) return

    Clipboard.setString(link)
    showSuccess({ title: 'Success', message: 'Channel link copied' })
  }, [link])

  const handleShare = useCallback(async () => {
    await Share.share({
      message: `Join ${link}`,
    })
  }, [link])

  return (
    /* TODO: test 'fullWidth' here */
    <Column {...pick(rest)} backgroundColor="primary" fullWidth>
      <Text medium>Invite Link</Text>
      <Content mt={3}>
        {!!link && (
          <>
            <Text medium>{link}</Text>
            <ActionButton
              onPress={() => {
                setModalVisible(true)
              }}
            >
              <ThreeDotsImage fill="text" />
            </ActionButton>
          </>
        )}
      </Content>
      <Row mt={4}>
        <ButtonContainer onPress={handleCopy}>
          <Icon glyph={copyIcon} mr={3} size={18} />
          <Text color="textContrast">Copy</Text>
        </ButtonContainer>
        <ButtonContainer ml={4} onPress={handleShare}>
          <Icon glyph={shareIcon} mr={3} size={18} />
          <Text color="textContrast">Share</Text>
        </ButtonContainer>
      </Row>
      <ChannelLinkQRCodeModal
        link={link}
        visible={modalVisible}
        onHide={() => {
          setModalVisible(false)
        }}
      />
    </Column>
  )
}

export default ChannelInviteLink
