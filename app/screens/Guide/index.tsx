import React, { useState } from 'react'

import { arrowForwardIcon, backArrowIcon } from 'assets/images'

import { ProgressBar, Row, Text } from 'components/ui'

import { StepIcon } from './styles'

function GuideScreen() {
  const [step, setStep] = useState(1)

  return (
    <>
      <Row height={50} px={5} alignCenter justifyBetween>
        <StepIcon
          glyph={backArrowIcon}
          size={12}
          tintColor="screen.guide.progressBarSection.rightIcon.tintColor"
        />
        <Text color="#434343" fontSize={12} alignCenter bold>
          Step: {`0${step}`.slice(-2)}
        </Text>
        <StepIcon
          glyph={arrowForwardIcon}
          size={12}
          tintColor="screen.guide.progressBarSection.rightIcon.tintColor"
        />
      </Row>
      <ProgressBar px={5} right={100 - (step / 7) * 100} />
    </>
  )
}

export default GuideScreen
