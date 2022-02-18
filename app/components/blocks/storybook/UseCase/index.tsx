import React from 'react'

import { useScopedI18n } from 'services/i18n'

import { Column, Text } from 'components/ui'

import { LabelContainer } from './styles'

type Props = {
  center?: boolean
  children: React.ReactNode
  title: string
  usage?: string
}

function StorybookUseCase({ title, usage, center, children }: Props) {
  const s = useScopedI18n('block.storybook')

  return (
    <Column backgroundColor="storybookUseCaseBackground">
      <Column p={5} pt={6} borderBottom borderTop>
        <LabelContainer>
          <Text color="storybookUseCaseLabel" fontSize={0} pt={1} px={2}>
            {s('phrase.useCase')}
          </Text>
        </LabelContainer>

        <Text semiBold>{title}</Text>

        {usage ? (
          <Text fontSize={0} mt={1}>
            {usage}
          </Text>
        ) : null}
      </Column>

      <Column alignCenter={center} backgroundColor="storybookUseCaseContentBackground" p={5}>
        {children}
      </Column>
    </Column>
  )
}

StorybookUseCase.defaultProps = {
  center: undefined,
  usage: undefined,
}

export default StorybookUseCase
