import React, { ReactNode } from 'react'

import { BackgroundLayer, BlankContainer, GradientLayer } from './styles'

type Props = {
  url?: string
  children: ReactNode
}

function HeaderContainer({ url, children }: Props) {
  return (
    <BlankContainer>
      {children}
      {!!url && (
        <>
          <BackgroundLayer source={{ uri: url }} />
          <GradientLayer />
        </>
      )}
    </BlankContainer>
  )
}

export default HeaderContainer
