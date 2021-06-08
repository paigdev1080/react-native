import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import { useMutation } from '@apollo/client'
import { StackScreenProps } from '@react-navigation/stack'

import padStart from 'lodash/padStart'

import {
  appGuideJourneyImage,
  appGuideMoneyImage,
  appGuidePossibilitiesImage,
  appGuideSecureImage,
  appGuideSolutionsImage,
  appGuideStayAlwaysImage,
  appGuideWelcomeImage,
  arrowBackIcon,
  arrowForwardIcon,
} from 'assets/images'

import completeOnboardingStepMutation from 'graphql/mutations/completeOnboardingStep.graphql'
import meQuery from 'graphql/queries/me.graphql'

import { OnboardingStep } from 'constants/values'

import t from 'services/i18n'
import { showError } from 'services/toast'
import WalletService from 'services/wallet'

import Utils from 'utils'

import { useGrid } from 'hooks'

import { Button, Column, ProgressBar, Row, Text } from 'components/ui'

import AppGuideList from './List'
import { OpacityButton, StepIcon } from './styles'

type Props = StackScreenProps<Record<string, any | undefined>, string>

const formatValue = (value) => padStart(value, 2, '0')

const screens = [
  {
    id: 1,
    title: t('screen.appGuide.screen.welcome.title'),
    description: t('screen.appGuide.screen.welcome.description'),
    image: appGuideWelcomeImage,
  },
  {
    id: 2,
    title: t('screen.appGuide.screen.secure.title'),
    description: t('screen.appGuide.screen.secure.description'),
    image: appGuideSecureImage,
  },
  {
    id: 3,
    title: t('screen.appGuide.screen.solutions.title'),
    description: t('screen.appGuide.screen.solutions.description'),
    image: appGuideSolutionsImage,
  },
  {
    id: 4,
    title: t('screen.appGuide.screen.journey.title'),
    description: t('screen.appGuide.screen.journey.description'),
    image: appGuideJourneyImage,
  },
  {
    id: 5,
    title: t('screen.appGuide.screen.stayAlways.title'),
    description: t('screen.appGuide.screen.stayAlways.description'),
    image: appGuideStayAlwaysImage,
  },
  {
    id: 6,
    title: t('screen.appGuide.screen.possibilities.title'),
    description: t('screen.appGuide.screen.possibilities.description'),
    image: appGuidePossibilitiesImage,
  },
  {
    id: 7,
    title: t('screen.appGuide.screen.money.title'),
    description: t('screen.appGuide.screen.money.description'),
    image: appGuideMoneyImage,
  },
]

function AppGuideScreen(props: Props) {
  const [completeOnboardingStep] = useMutation(completeOnboardingStepMutation, {
    refetchQueries: [{ query: meQuery }],
  })

  const screensRef = useRef(null)

  const [step, setStep] = useState(1)
  const [pressed, setPressed] = useState(false)
  const [isWalletInstalled, setWalletInstalled] = useState(false)

  const { columnWidth, onLayout } = useGrid({
    numColumns: 1,
  })

  const barOffset = useMemo(() => 100 - (step / screens.length) * 100, [step])

  const handleIncreaseStep = useCallback(() => {
    if (step < screens.length) {
      setStep(step + 1)
    }
  }, [step])

  const handleDecreaseStep = useCallback(() => {
    if (step > 1) {
      setStep(step - 1)
    }
  }, [step])

  const handleListPosition = useCallback(
    (event) => {
      if (pressed) {
        const currentItemIndex = (event.nativeEvent.contentOffset.x + columnWidth) / columnWidth
        setStep(+currentItemIndex.toFixed(0))
      }
    },
    [columnWidth, pressed],
  )

  const handleListPress = useCallback((status) => {
    setPressed(status)
  }, [])

  const handleFinishGuide = useCallback(async () => {
    try {
      await completeOnboardingStep({
        variables: { step: OnboardingStep.Guide },
      })
    } catch (error) {
      showError({
        title: t('common.toastMessage.error.title'),
        message: Utils.Error.formatMessage(error.message),
      })
    }
  }, [completeOnboardingStep])

  useEffect(() => {
    if (!pressed && screensRef.current) {
      screensRef.current.scrollToOffset({ offset: columnWidth * (step - 1) })
    }
  }, [pressed, step, screensRef, columnWidth])

  useEffect(() => {
    ;(async () => {
      await WalletService.installed().then((status) => {
        setWalletInstalled(status)
      })
    })()
  }, [])

  return (
    <>
      <Column px={5}>
        <Row height={43} alignCenter justifyBetween>
          <OpacityButton onPress={handleDecreaseStep}>
            <StepIcon
              glyph={arrowBackIcon}
              size={12}
              tintColor={`screen.appGuide.progressBarSection.rightIcon.${
                step === 1 ? 'tintColorInvisible' : 'tintColor'
              }`}
            />
          </OpacityButton>

          <Text color="textAppGuide" fontSize={12} alignCenter semiBold>
            {`${t('screen.appGuide.stepLabel')}: ${formatValue(step)}/${formatValue(
              screens.length,
            )} `}
          </Text>

          <OpacityButton onPress={handleIncreaseStep}>
            <StepIcon
              glyph={arrowForwardIcon}
              size={12}
              tintColor={`screen.appGuide.progressBarSection.rightIcon.${
                step === screens.length ? 'tintColorInvisible' : 'tintColor'
              }`}
            />
          </OpacityButton>
        </Row>

        <ProgressBar right={barOffset} />
      </Column>
      <AppGuideList
        columnWidth={columnWidth}
        data={screens}
        isWalletInstalled={isWalletInstalled}
        ref={screensRef}
        onLayout={onLayout}
        onScroll={handleListPosition}
        onTouchEnd={() => handleListPress(false)}
        onTouchStart={() => handleListPress(true)}
      />
      <Column px={5}>
        <Button
          mb={14}
          title={
            step !== screens.length
              ? t('screen.appGuide.button.nextStep')
              : t('screen.appGuide.button.finishGuide')
          }
          onPress={step !== screens.length ? handleIncreaseStep : handleFinishGuide}
        />
      </Column>
    </>
  )
}

export default AppGuideScreen
