import React, { useCallback } from 'react'

import { Checkmark, Container, Content } from './styles'

type Props = {
  value: boolean
  onChange: (value: boolean) => void
}

function Checkbox({ value, onChange }: Props) {
  const handlePress = useCallback(() => {
    onChange(!value)
  }, [value, onChange])

  return (
    <Container onPress={handlePress}>
      <Content checked={value}>{value && <Checkmark />}</Content>
    </Container>
  )
}

export default Checkbox
