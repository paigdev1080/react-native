import React, { ReactNode } from 'react'

import { BackgroundLayer, BlankContainer, GradientLayer } from './styles'

type Props = {
  children?: ReactNode
  url?: string
}

function HeaderContainer({ children, url }: Props) {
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
