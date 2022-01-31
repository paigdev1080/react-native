import React, { useMemo } from 'react'
import { pick } from '@styled-system/props'
import linkify from 'linkify-it'
import { FontSizeProps, LineHeightProps, MarginProps, PaddingProps } from 'styled-system'

import Text from 'components/ui/Text'

type Props = FontSizeProps &
  LineHeightProps &
  MarginProps &
  PaddingProps & {
    children?: string
    onURLPress?: (url: string) => void
  }

function Hyperlink({ children, onURLPress, ...rest }: Props) {
  const formattedSegments = useMemo(() => {
    if (!children) return undefined

    const elements: any = []
    let last = 0
    const segments = linkify().match(children)

    segments?.forEach(({ index, lastIndex, text, url }) => {
      const nonLinkedText = children.substring(last, index)

      if (nonLinkedText) {
        elements.push(nonLinkedText)
      }

      elements.push(
        <Text
          color="genericControlSecondary"
          key={url + index}
          style={{ textDecorationLine: 'underline' }}
          onPress={() => {
            onURLPress?.(url)
          }}
        >
          {text}
        </Text>,
      )

      last = lastIndex
    })

    elements.push(children.substring(last, children.length))

    return elements
  }, [children, onURLPress])

  return <Text {...pick(rest)}>{formattedSegments}</Text>
}

export default Hyperlink
