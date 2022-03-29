import React, { ComponentProps } from 'react'

import Radio from 'components/ui/Radio'
import Text from 'components/ui/Text'

import { Container, ContainerProps } from './styles'

type Props = ContainerProps & {
  selected?: ComponentProps<typeof Radio>['selected']
  title?: string
  onPress?: () => void
}

function RadioButton({ selected, title, onPress, ...rest }: Props) {
  return (
    <Container {...rest} onPress={onPress}>
      <Radio selected={selected} />
      {!!title && (
        <Text ml={3} numberOfLines={1} stretch>
          {title}
        </Text>
      )}
    </Container>
  )
}

export default RadioButton
