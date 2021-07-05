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
          <GradientLayer />
          <BackgroundLayer source={{ uri: url }} />
        </>
      )}
    </BlankContainer>
  )
}

export default HeaderContainer
