import React from 'react'
import { StyleProp, ViewStyle } from 'react-native'

import Text from 'components/ui/Text'
import { Column } from 'components/ui/View'

type Props = {
  error: string
  style?: StyleProp<ViewStyle>
}

function FieldError({ error, style }: Props) {
  return (
    <Column style={style}>
      <Text color="statusNegative" fontSize={0} numberOfLines={2}>
        {error}
      </Text>
    </Column>
  )
}

FieldError.defaultProps = {
  style: undefined,
}

export default FieldError
