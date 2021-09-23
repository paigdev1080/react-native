import React, { useEffect, useState } from 'react'
import { StackScreenProps } from '@react-navigation/stack'

import { SafeAreaView } from 'services/safeArea'

import { Button, CircularProgressBar, Column, CurrencyIcon, StatusBar, Text } from 'components/ui'

import { Container } from './styles'

type Props = StackScreenProps<Record<string, any | undefined>, string> & {
  onBuyCoin?: () => void
}

function DeFiWalletStatusScreen({ onBuyCoin, ...rest }: Props) {
  const [progress, setProgress] = useState({ seconds: 30, percentage: 100 })
  const [refreshDisabled, setRefreshDiabled] = useState(true)

  useEffect(() => {
    if (progress.seconds === 0) {
      setRefreshDiabled(false)
      return
    }

    const interval = setInterval(() => {
      const updatedSeconds = progress.seconds - 1
      // const updatedPercentage = (1 - updatedSeconds / 30) * 100 Progress up
      const updatedPercentage = (updatedSeconds / 30) * 100
      setProgress((prevState) => ({
        ...prevState,
        seconds: updatedSeconds,
        percentage: updatedPercentage,
      }))
    }, 1000)

    return () => clearInterval(interval)
  }, [progress])

  return (
    <SafeAreaView bottom>
      <Container px={5}>
        <StatusBar barStyle="dark-content" />

        <Column fullHeight justifyBetween>
          <Column>
            <Column pt={6} px={6} alignCenter>
              <CurrencyIcon coin="bitcoin" size={54} />
              <Text fontSize={16} mt={13} semiBold>
                1.2345 <Text fontSize={16}>BNB</Text>
              </Text>
            </Column>

            <Text fontSize={16} mt={40} px={6} alignCenter bold>
              We&apos;re refreshing your wallet status. You can manually refresh in 30seconds if the
              amount didn&apos;t appear
            </Text>

            <Column mb={6} mt={7} alignCenter>
              <CircularProgressBar
                barColor="#0073F7" // TODO: Update to project color sytem
                borderColor="#CEE5FF" // TODO: Update to project color sytem
                borderWidth={5}
                progress={progress.percentage}
                seconds={progress.seconds}
                size={90}
              />
            </Column>

            <Column alignCenter>
              <Button disabled={refreshDisabled} title="      Refresh      " small />
            </Column>
          </Column>

          <Column>
            <Button title="+ BUY BNB" onPress={onBuyCoin} />
          </Column>
        </Column>
      </Container>
    </SafeAreaView>
  )
}

export default DeFiWalletStatusScreen
