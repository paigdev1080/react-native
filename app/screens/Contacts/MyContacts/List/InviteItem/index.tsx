import React, { useCallback } from 'react'
import { useMutation } from '@apollo/client'

import acceptInviteMutation from 'graphql/mutations/acceptInvite.graphql'
import declineInviteMutation from 'graphql/mutations/declineInvite.graphql'

import t from 'services/i18n'
import { showError } from 'services/toast'

import Utils from 'utils'

import { UserImage } from 'components/blocks'
import { Button, Row } from 'components/ui'

import { Container, Description, Details, Title } from './styles'

type Props = {
  first: boolean
  invite: Api.Invite
  onInviteAccept: (invite: Api.Invite) => void
  onInviteReject: (invite: Api.Invite) => void
}

function InviteItem({ invite, first, onInviteAccept, onInviteReject }: Props) {
  const hasStatus = !!invite.invitedBy.profile.statusMessage
  const nickname = Utils.User.getNickname(invite.invitedBy)
  const user = invite.invitedBy

  const [acceptInvite] = useMutation(acceptInviteMutation, {
    update: (cache, { data }) => {
      if (data.acceptInvite.ok) {
        onInviteAccept(invite)
      }
    },
  })

  const [declineInvite] = useMutation(declineInviteMutation, {
    update: (cache, { data }) => {
      if (data.declineInvite.ok) {
        onInviteReject(invite)
      }
    },
  })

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
    <Container first={first} px={6}>
      <UserImage
        image={user?.profile?.avatar?.medium?.url}
        label={nickname}
        labelColorString={user?.id}
        size={50}
      />

      <Details hasStatus={hasStatus} ml={4}>
        <Title fontSize={2} numberOfLines={1} bold>
          {nickname}
        </Title>

        {hasStatus && (
          <Description numberOfLines={1}>{invite.invitedBy.profile.statusMessage}</Description>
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
