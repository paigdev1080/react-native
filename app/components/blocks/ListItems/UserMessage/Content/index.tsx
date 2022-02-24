import React, { useMemo } from 'react'
import { pick } from '@styled-system/props'
import linkify from 'linkify-it'

import transform from 'lodash/transform'

import { Text } from 'components/ui'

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
  children?: string
  incoming?: boolean
  onURLPress?: (url: string) => void
}

function Content({ children, incoming = false, onURLPress, ...rest }: Props) {
  const formattedSegments = useMemo(() => {
    if (!children) return null

    let last = 0
    const segments = linkifier.match(children)

    if (!segments) return children

    const elements = transform<linkify.Match, (string | JSX.Element)[]>(
      segments,
      (acc, segment, index, items) => {
        const isLastSegment = items.length === index + 1
        const textPrev = children.substring(last, segment.index)
        const textNext = children.substring(segment.lastIndex)

        if (textPrev) acc.push(textPrev)

        if (segment.schema === '@') {
          acc.push(
            <Text color={incoming ? 'text' : 'textContrast'} key={segment.text + index} semiBold>
              {segment.text}
            </Text>,
          )
        } else {
          acc.push(
            <Text
              color={incoming ? 'text' : 'textContrast'}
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
  }, [children, incoming, onURLPress])

  return (
    <Text color={incoming ? 'text' : 'textContrast'} lineHeight={1} {...pick(rest)}>
      {formattedSegments}
    </Text>
  )
}

export default Content
