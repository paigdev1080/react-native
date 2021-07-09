import React, { useMemo } from 'react'
import { Linking } from 'react-native'
import { pick } from '@styled-system/props'
import linkify from 'linkify-it'
import { MarginProps, PaddingProps } from 'styled-system'

import Text from 'components/ui/Text'

type Props = MarginProps &
  PaddingProps & {
    children?: string
  }

function Hyperlink({ children, ...rest }: Props) {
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
        <Text color="textTertiary" key={url + index} onPress={() => Linking.openURL(url)}>
          {text}
        </Text>,
      )

      last = lastIndex
    })

    elements.push(children.substring(last, children.length))

    return elements
  }, [children])

  return <Text {...pick(rest)}>{formattedSegments}</Text>
}

export default Hyperlink
