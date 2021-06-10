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

import { Button, Column, Icon, ProgressBar, Row, Text } from 'components/ui'

import AppGuideList from './List'
import { OpacityButton } from './styles'

type Props = StackScreenProps<Record<string, any | undefined>, string>

const FORMAT_VALUE = (value) => padStart(value, 2, '0')

const SCREENS = [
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

  const listRef = useRef(null)

  const [stepId, setStepId] = useState(1)
  const [isWalletInstalled, setWalletInstalled] = useState(false)
  const [columnWidth, setColumnWidth] = useState(0)
  const [isScrolling, setScrolling] = useState(false)

  const barOffset = useMemo(() => 100 - (stepId / SCREENS.length) * 100, [stepId])

  const handleUpdateStep = useCallback(
    (shift) => () => {
      const newStep = Math.min(7, Math.max(1, stepId + shift))
      setStepId(newStep)
      listRef.current?.scrollToIndex({ index: newStep - 1 })
    },
    [stepId],
  )

  const handleScroll = useCallback(
    (status) => () => {
      setScrolling(status)
    },
    [],
  )

  const handleFinishGuide = useCallback(async () => {
    try {
      await completeOnboardingStep({
        variables: { stepId: OnboardingStep.Guide },
      })
    } catch (error) {
      showError({
        title: t('common.toastMessage.error.title'),
        message: Utils.Error.formatMessage(error.message),
      })
    }
  }, [completeOnboardingStep])

  const handleLayout = useCallback((event) => {
    setColumnWidth(event.nativeEvent.layout.width)
  }, [])

  useEffect(() => {
    WalletService.installed().then((status) => {
      setWalletInstalled(status)
    })
  }, [])

  const handleListPosition = useCallback(
    (event) => {
      if (isScrolling) {
        const currentItemIndex = (event.nativeEvent.contentOffset.x + columnWidth) / columnWidth
        setStepId(+currentItemIndex.toFixed(0))
      }
    },
    [columnWidth, isScrolling],
  )

  return (
    <>
      <Column px={5}>
        <Row height={43} alignCenter justifyBetween>
          <OpacityButton disabled={stepId === 1} right={16} onPress={handleUpdateStep(-1)}>
            <Icon
              glyph={arrowBackIcon}
              size={12}
              tintColor={
                stepId !== 1 ? 'screen.appGuide.progressBarSection.arrowIcon.tintColor' : 'white'
              }
              width={44}
            />
          </OpacityButton>

          <Text color="textAppGuide" fontSize={12} alignCenter semiBold>
            {`${t('screen.appGuide.stepLabel')}: ${FORMAT_VALUE(stepId)}/${FORMAT_VALUE(
              SCREENS.length,
            )} `}
          </Text>

          <OpacityButton
            disabled={stepId === SCREENS.length}
            left={16}
            onPress={handleUpdateStep(1)}
          >
            <Icon
              glyph={arrowForwardIcon}
              size={12}
              tintColor={
                stepId !== SCREENS.length
                  ? 'screen.appGuide.progressBarSection.arrowIcon.tintColor'
                  : 'white'
              }
              width={44}
            />
          </OpacityButton>
        </Row>

        <ProgressBar right={barOffset} />
      </Column>

      <AppGuideList
        columnWidth={columnWidth}
        data={SCREENS}
        isWalletInstalled={isWalletInstalled}
        ref={listRef}
        onLayout={handleLayout}
        onMomentumScrollEnd={handleScroll(false)}
        onScroll={handleListPosition}
        onScrollBeginDrag={handleScroll(true)}
      />

      <Column px={5}>
        <Button
          mb={14}
          title={
            stepId !== SCREENS.length
              ? t('screen.appGuide.button.nextStep')
              : t('screen.appGuide.button.finishGuide')
          }
          onPress={stepId !== SCREENS.length ? handleUpdateStep(1) : handleFinishGuide}
        />
      </Column>
    </>
  )
}

export default AppGuideScreen
