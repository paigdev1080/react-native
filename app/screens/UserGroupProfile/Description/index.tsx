import React from 'react'

import { useScopedI18n } from 'services/i18n'

import { Column } from 'components/new/ui'
import { Text } from 'components/ui'

type Props = {
  description?: string
}

function Description({ description }: Props) {
  const s = useScopedI18n('screen.userGroupProfile')
  return (
    <Column bg="primary" px={5} py={5} justifyAround stretch>
      <Text color="userProfile.section.color" medium>
        {s('phrase.description')}
      </Text>
      <Text pt={3}>{description}</Text>
    </Column>
  )
}

export default Description
