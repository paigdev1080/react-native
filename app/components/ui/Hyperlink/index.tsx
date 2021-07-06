import React, { useMemo } from 'react'
import { Linking } from 'react-native'
import { pick } from '@styled-system/props'
import linkify from 'linkify-it'
import { MarginProps, PaddingProps } from 'styled-system'

import Text from 'components/ui/Text'

type Props = MarginProps &
  PaddingProps & {
    children: string
  }

function Hyperlink({ children, ...rest }: Props) {
  const formatedSegments = useMemo(() => {
    const elements: any = []
    let last = 0
    const segments = linkify().match(children)

    segments?.forEach(({ index, lastIndex, text, url }) => {
      const nonLinkedText = children.substring(last, index)

      if (nonLinkedText) {
        elements.push(nonLinkedText)
      }
      last = lastIndex
      elements.push(
        <Text color="textTertiary" key={url + index} onPress={() => Linking.openURL(url)}>
          {text}
        </Text>,
      )
    })

    elements.push(children.substring(last, children.length))

    return elements
  }, [children])

  return <Text {...pick(rest)}>{formatedSegments.map((text) => text)}</Text>
}

export default Hyperlink
