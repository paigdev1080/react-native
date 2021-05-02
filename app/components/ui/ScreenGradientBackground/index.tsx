import React from 'react'

import { Container, GradientCircle } from './styles'

function radians(degree: number) {
  return (degree * Math.PI) / 180
}

// TODO: add props for circles
function ScreenGradientBackground() {
  return (
    <Container>
      <GradientCircle angle={radians(223)} right={-162} size={325} top={-120} />
      <GradientCircle angle={radians(225)} left={-40} size={106} top={160} />
      <GradientCircle angle={radians(43)} bottom={-58} left={-61} size={211} />
    </Container>
  )
}

export default ScreenGradientBackground
