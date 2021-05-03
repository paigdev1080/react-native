import React from 'react'
import { pick } from '@styled-system/props'

import { sortIcon } from 'assets/images'

import { Icon } from 'components/ui'

import { AccessoryContainer, Container, ContainerProps, TextInput } from './styles'

type Props = ContainerProps & {
  placeholder?: string
}

function TransactionSetupScreenDescriptionField({ placeholder, ...rest }: Props) {
  return (
    <Container {...pick(rest)} px={5}>
      <AccessoryContainer left={5}>
        <Icon glyph={sortIcon} size={21} />
      </AccessoryContainer>
      <TextInput ml={37} placeholder={placeholder} />
    </Container>
  )
}

TransactionSetupScreenDescriptionField.defaultProps = {
  placeholder: undefined,
}

export default TransactionSetupScreenDescriptionField
