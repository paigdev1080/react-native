import React, { useMemo } from 'react'

import Utils from 'utils'

import { Column, Row } from 'components/new/ui'
import { Text } from 'components/ui'

import { Bubble } from '../../Elements'
import Cell from './Cell'

type Props = {
  extended?: boolean
  incoming?: boolean
  message: Api.ChatMessage
  onAttachmentPress?: (attachment: Api.ChatAttachment) => void
  onAttachmentLongPress?: (attachment: Api.ChatAttachment) => void
  onLongPress?: () => void
}

const LARGE_PHOTO_RATIO = 223 / 150
const SMALL_PHOTO_RATIO = 110 / 70

function ImageVideoMessageType({
  message,
  incoming,
  extended,
  onAttachmentPress,
  onAttachmentLongPress,
  onLongPress,
}: Props) {
  const nickname = message.user ? Utils.User.getNickname(message.user) : ''

  const content = useMemo(() => {
    const renderCell = (
      attachment: Api.ChatAttachment,
      {
        stretch,
        ml,
        mt,
        ratio = 1,
      }: { stretch?: boolean; ml?: number; mt?: number; ratio?: number } = {},
    ) => (
      <Cell
        attachment={attachment}
        ml={ml}
        mt={mt}
        ratio={ratio}
        stretch={stretch}
        onLongPress={() => onAttachmentLongPress?.(attachment)}
        onPress={() => onAttachmentPress?.(attachment)}
      />
    )

    if (message.attachments.length === 0) {
      return null
    }
    if (message.attachments.length === 1) {
      return renderCell(message.attachments[0], { ratio: LARGE_PHOTO_RATIO })
    }
    if (message.attachments.length === 2) {
      return (
        <Column>
          {renderCell(message.attachments[0], { ratio: LARGE_PHOTO_RATIO })}

          <Row mt={1}>
            {renderCell(message.attachments[1], { ratio: LARGE_PHOTO_RATIO, stretch: true })}
          </Row>
        </Column>
      )
    }
    if (message.attachments.length === 3) {
      return (
        <Column>
          {renderCell(message.attachments[0], { ratio: LARGE_PHOTO_RATIO })}

          <Row mt={1}>
            {renderCell(message.attachments[1], { ratio: SMALL_PHOTO_RATIO, stretch: true })}
            {renderCell(message.attachments[2], { ratio: SMALL_PHOTO_RATIO, stretch: true, ml: 1 })}
          </Row>
        </Column>
      )
    }

    // TODO: Handle more than 4 attachments
    return (
      <Column>
        <Row>
          {renderCell(message.attachments[0], { ratio: SMALL_PHOTO_RATIO, stretch: true })}
          {renderCell(message.attachments[1], { ratio: SMALL_PHOTO_RATIO, stretch: true, ml: 1 })}
        </Row>

        <Row mt={1}>
          {renderCell(message.attachments[2], { ratio: SMALL_PHOTO_RATIO, stretch: true })}
          {renderCell(message.attachments[3], { ratio: SMALL_PHOTO_RATIO, stretch: true, ml: 1 })}
        </Row>
      </Column>
    )
  }, [message.attachments, onAttachmentPress, onAttachmentLongPress])

  return (
    <Bubble incoming={incoming} stretch onLongPress={() => onLongPress?.()}>
      {incoming && extended && (
        <Column p={3}>
          <Text color="accent" fontSize={0} medium>
            {nickname}
          </Text>
        </Column>
      )}

      <Column p={1} pt={incoming && extended ? 0 : 1}>
        {content}
      </Column>
    </Bubble>
  )
}

export default ImageVideoMessageType
