import React, { useCallback } from 'react'

import { useScopedI18n } from 'services/i18n'

import Utils from 'utils'

import { UserImage } from 'components/blocks'
import { Button, Row } from 'components/ui'

import { Container, Description, Details, Title } from './styles'

type Props = {
  first: boolean
  isParticipantCreator: boolean
  isParticipantViewer: boolean
  isViewerAdmin: boolean
  participant: Api.ChatParticipant
  onChangeAccess: (userId: string, admin: boolean) => void
  onRemove: (userId: string) => void
}

function ParticipantItem({
  participant,
  first,
  isParticipantCreator,
  isParticipantViewer,
  isViewerAdmin,
  onChangeAccess,
  onRemove,
}: Props) {
  const s = useScopedI18n('screen.userGroupMembers')
  const nickname = Utils.User.getNickname(participant.user)
  const hasStatus = !!participant.user.profile.statusMessage

  const renderButtons = () => {
    if (isParticipantCreator || !isViewerAdmin) return null

    return (
      <Row>
        {participant.admin ? (
          <Button
            title={s('button.demoteToMember')}
            secondary
            small
            onPress={() => onChangeAccess(participant.user.id, false)}
          />
        ) : (
          <Button
            title={s('button.promoteToAdmin')}
            secondary
            small
            onPress={() => onChangeAccess(participant.user.id, true)}
          />
        )}

        {!isParticipantViewer && (
          <Button
            ml={3}
            title={s('button.remove')}
            small
            tertiary
            onPress={() => onRemove(participant.user.id)}
          />
        )}
      </Row>
    )
  }

  return (
    <Container first={first} px={6} py={4}>
      <UserImage
        image={participant?.user?.profile?.avatar?.medium?.url}
        label={nickname}
        labelColorString={participant?.user?.id}
        size={50}
      />

      <Details hasStatus={hasStatus} mx={4}>
        <Row alignCenter>
          <Title fontSize={2} numberOfLines={1} bold>
            {nickname}
          </Title>
        </Row>

        {hasStatus && (
          <Description numberOfLines={1}>{participant.user.profile.statusMessage}</Description>
        )}
      </Details>

      {renderButtons()}
    </Container>
  )
}

export default ParticipantItem
