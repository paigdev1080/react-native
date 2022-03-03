import React, { useMemo } from 'react'
import linkify from 'linkify-it'

import transform from 'lodash/transform'

import Utils from 'utils'

import { Text } from 'components/ui'

import { Bubble, RepliedMessage } from '../../Elements'

const linkifier = linkify()

linkifier.add('@', {
  validate(text, pos, self) {
    const tail = text.slice(pos)

    if (!self.re.mention) {
      self.re.mention = /(?:@?\[([^[]*)]\(([^(]*)\))/ // eslint-disable-line no-param-reassign
    }

    if (self.re.mention.test(tail)) {
      return tail.match(self.re.mention)?.[0]?.length || 0
    }

    return 0
  },
  normalize(match) {
    const result = match.raw.match(linkifier.re.mention)
    match.text = result ? `${match.schema}${result[1]}` : match.schema // eslint-disable-line no-param-reassign
  },
})

type Props = React.ComponentProps<typeof Text> & {
  message: Api.ChatMessage
  extended?: boolean
  incoming?: boolean
  onLongPress?: () => void
  onURLPress?: (url: string) => void
}

function TextMessageType({
  message,
  extended = false,
  incoming = false,
  onLongPress,
  onURLPress,
}: Props) {
  const nickname = message.user ? Utils.User.getNickname(message.user) : ''
  const value = message.content || ''

  const formattedSegments = useMemo(() => {
    let last = 0
    const segments = linkifier.match(value)

    if (!segments) return value

    const elements = transform<linkify.Match, (string | JSX.Element)[]>(
      segments,
      (acc, segment, index, items) => {
        const isLastSegment = items.length === index + 1
        const textPrev = value.substring(last, segment.index)
        const textNext = value.substring(segment.lastIndex)

        if (textPrev) acc.push(textPrev)

        if (segment.schema === '@') {
          acc.push(
            <Text color={incoming ? 'accent' : 'textContrast'} key={segment.text + index} semiBold>
              {segment.text}
            </Text>,
          )
        } else {
          acc.push(
            <Text
              color={incoming ? 'accent' : 'textContrast'}
              key={segment.text + index}
              underline
              onPress={() => onURLPress?.(segment.url)}
            >
              {segment.text}
            </Text>,
          )
        }

        if (textNext && isLastSegment) acc.push(textNext)

        last = segment.lastIndex
      },
      [],
    )

    return elements
  }, [value, incoming, onURLPress])

  return (
    <Bubble incoming={incoming} p={3} onLongPress={() => onLongPress?.()}>
      {incoming && extended && (
        <Text color="accent" fontSize={0} mb={3} medium>
          {nickname}
        </Text>
      )}

      {!!message.replyTo && <RepliedMessage incoming={incoming} mb={3} message={message.replyTo} />}

      <Text color={incoming ? 'text' : 'textContrast'}>{formattedSegments}</Text>
    </Bubble>
  )
}

export default TextMessageType
