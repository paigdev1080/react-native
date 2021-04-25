import React, { useCallback } from 'react'
import { useMutation } from '@apollo/client'

import acceptInviteMutation from 'graphql/mutations/acceptInvite.graphql'
import declineInviteMutation from 'graphql/mutations/declineInvite.graphql'

import t from 'services/i18n'
import { showError } from 'services/toast'

import Utils from 'utils'

import { Button, Row, Text } from 'components/ui'

import { Avatar, Container, Details } from './styles'

type Props = {
  invite: Api.Invite
  onInviteAccept: (inviteId: string) => void
  onInviteReject: (inviteId: string) => void
}

function InviteItem({ invite, onInviteAccept, onInviteReject }: Props) {
  const [acceptInvite] = useMutation(acceptInviteMutation, {
    update: (cache, { data }) => {
      if (data.acceptInvite.ok) {
        onInviteAccept(invite.id)
      }
    },
  })

  const [declineInvite] = useMutation(declineInviteMutation, {
    update: (cache, { data }) => {
      if (data.declineInvite.ok) {
        onInviteReject(invite.id)
      }
    },
  })

  const hasStatus = !!invite.invitedBy.profile.statusMessage

  const handleAccept = useCallback(async () => {
    try {
      await acceptInvite({ variables: { inviteToken: invite.inviteToken } })
    } catch (error) {
      showError({
        title: t('common.toastMessage.error.title'),
        message: Utils.Error.formatMessage(error.message),
      })
    }
  }, [invite, acceptInvite])

  const handleReject = useCallback(async () => {
    try {
      await declineInvite({ variables: { inviteToken: invite.inviteToken } })
    } catch (error) {
      showError({
        title: t('common.toastMessage.error.title'),
        message: Utils.Error.formatMessage(error.message),
      })
    }
  }, [invite, declineInvite])

  return (
    <Container px={5}>
      <Avatar />

      <Details hasStatus={hasStatus} ml={4}>
        <Text fontSize={2} numberOfLines={1} bold>
          {invite.invitedBy.login}
        </Text>

        {hasStatus && (
          <Text color="textDescription" numberOfLines={1}>
            {invite.invitedBy.profile.statusMessage}
          </Text>
        )}
      </Details>

      <Row ml={4}>
        <Button title="✓" onPress={handleAccept} />
        <Button ml={3} title="✕" onPress={handleReject} />
      </Row>
    </Container>
  )
}

export default InviteItem
