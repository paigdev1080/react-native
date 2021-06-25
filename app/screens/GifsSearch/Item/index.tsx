import React from 'react'
import { TouchableHighlight } from 'react-native'

import { Image } from 'components/ui'

function GifsSearchItem({ url, onPress }) {
  return (
    <TouchableHighlight activeOpacity={0} onPress={onPress}>
      <Image height={100} source={{ uri: url }} width={100} />
    </TouchableHighlight>
  )
}

export default GifsSearchItem
