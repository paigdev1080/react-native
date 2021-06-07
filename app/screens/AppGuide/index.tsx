import React, { useCallback, useMemo, useState } from 'react'
import { StackScreenProps } from '@react-navigation/stack'

import padStart from 'lodash/padStart'

import { arrowBackIcon, arrowForwardIcon } from 'assets/images'

import t from 'services/i18n'

import { Column, ProgressBar, Row, Text } from 'components/ui'

import { Button, StepIcon } from './styles'

type Props = StackScreenProps<Record<string, any | undefined>, string>

const maxSteps = 7
const formatValue = (value) => padStart(value, 2, '0')

function AppGuideScreen(props: Props) {
  const [step, setStep] = useState(1)

  const barOffset = useMemo(() => 100 - (step / maxSteps) * 100, [step])

  const handlePressStepIcon = useCallback(() => {
    setStep(2) // for test
  }, [])

  return (
    <Column>
      <Row height={43} px={5} alignCenter justifyBetween>
        <Button onPress={handlePressStepIcon}>
          <StepIcon
            glyph={arrowBackIcon}
            size={12}
            tintColor={`screen.appGuide.progressBarSection.rightIcon.${
              step === 1 ? 'tintColorInvisible' : 'tintColor'
            }`}
          />
        </Button>
        <Text color="textAppGuide" fontSize={12} alignCenter bold>
          {`${t('screen.appGuide.stepLabel')}: ${formatValue(step)}/${formatValue(maxSteps)} `}
        </Text>
        <Button onPress={handlePressStepIcon}>
          <StepIcon
            glyph={arrowForwardIcon}
            size={12}
            tintColor={`screen.appGuide.progressBarSection.rightIcon.${
              step === maxSteps ? 'tintColorInvisible' : 'tintColor'
            }`}
          />
        </Button>
      </Row>
      <ProgressBar px={5} right={barOffset} />
    </Column>
  )
}

export default AppGuideScreen
