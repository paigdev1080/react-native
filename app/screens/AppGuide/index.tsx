import React, { ElementRef, useCallback, useEffect, useMemo, useRef, useState } from 'react'
import { FlatList, Linking } from 'react-native'
import { useMutation } from '@apollo/client'
import { StackScreenProps } from '@react-navigation/stack'

import padStart from 'lodash/padStart'

import { arrowBackIcon, arrowForwardIcon } from 'assets/images'

import completeOnboardingStepMutation from 'graphql/mutations/completeOnboardingStep.graphql'
import meQuery from 'graphql/queries/me.graphql'

import { OnboardingStep } from 'constants/values'

import t from 'services/i18n'
import { showError } from 'services/toast'
import WalletDeepLinking from 'services/wallet/deepLinking'

import Utils from 'utils'

import { Button, Column, Icon, ProgressBar, Row, Text } from 'components/ui'

import { SCREENS } from './constants'
import Item from './Item'
import { OpacityButton } from './styles'

type Props = StackScreenProps<Record<string, any | undefined>, string>

const formatValue = (value) => padStart(value, 2, '0')

function AppGuideScreen(props: Props) {
  const listRef = useRef<ElementRef<typeof FlatList>>(null)

  const [loading, setLoading] = useState(false)
  const [stepId, setStepId] = useState(1)
  const [isWalletInstalled, setWalletInstalled] = useState(false)
  const [columnWidth, setColumnWidth] = useState(0)
  const [isScrolling, setScrolling] = useState(false)

  const [completeOnboardingStep] = useMutation(completeOnboardingStepMutation, {
    refetchQueries: [{ query: meQuery }],
  })

  const barOffset = useMemo(() => 100 - (stepId / SCREENS.length) * 100, [stepId])

  const handleUpdateStep = useCallback(
    (shift) => () => {
      const newStep = Math.min(SCREENS.length, Math.max(1, stepId + shift))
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
      setLoading(true)
      await completeOnboardingStep({
        variables: { step: OnboardingStep.Guide },
      })
    } catch (error: any) {
      setLoading(false)
      showError({
        title: t('common.toastMessage.error.title'),
        message: Utils.Error.formatMessage(error.message),
      })
    }
  }, [completeOnboardingStep])

  const handleListLayout = useCallback((event) => {
    setColumnWidth(event.nativeEvent.layout.width)
  }, [])

  useEffect(() => {
    WalletDeepLinking.isInstalled().then((status) => {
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

  const handleItemOpenUrl = useCallback(
    (item) => async () => {
      await Linking.openURL(item?.url)
    },
    [],
  )

  const renderItem = useCallback(
    ({ item }) => (
      <Item
        item={item}
        urlHidden={isWalletInstalled}
        width={columnWidth}
        onOpenUrl={handleItemOpenUrl(item)}
      />
    ),
    [columnWidth, handleItemOpenUrl, isWalletInstalled],
  )

  return (
    <Column pb={5} stretch>
      <Column px={5}>
        <Row height={43} alignCenter justifyBetween>
          <OpacityButton disabled={stepId === 1 || loading} onPress={handleUpdateStep(-1)}>
            {stepId !== 1 && (
              <Icon
                glyph={arrowBackIcon}
                size={14}
                tintColor="screen.appGuide.progressBarSection.arrowIcon.tintColor"
              />
            )}
          </OpacityButton>

          <Text color="textAppGuide" fontSize={12} alignCenter semiBold>
            {`${t('screen.appGuide.stepLabel')}: ${formatValue(stepId)}/${formatValue(
              SCREENS.length,
            )} `}
          </Text>

          <OpacityButton
            disabled={stepId === SCREENS.length || loading}
            right
            onPress={handleUpdateStep(1)}
          >
            {stepId !== SCREENS.length && (
              <Icon
                glyph={arrowForwardIcon}
                size={14}
                tintColor="screen.appGuide.progressBarSection.arrowIcon.tintColor"
              />
            )}
          </OpacityButton>
        </Row>
        <ProgressBar right={barOffset} />
      </Column>

      <FlatList
        data={SCREENS}
        ref={listRef}
        renderItem={renderItem}
        scrollEnabled={!loading}
        showsHorizontalScrollIndicator={false}
        horizontal
        pagingEnabled
        onLayout={handleListLayout}
        onMomentumScrollEnd={handleScroll(false)}
        onScroll={handleListPosition}
        onScrollBeginDrag={handleScroll(true)}
      />

      <Column px={5}>
        <Button
          loading={loading}
          title={
            stepId !== SCREENS.length
              ? t('screen.appGuide.button.nextStep')
              : t('screen.appGuide.button.finishGuide')
          }
          onPress={stepId !== SCREENS.length ? handleUpdateStep(1) : handleFinishGuide}
        />
      </Column>
    </Column>
  )
}

export default AppGuideScreen
