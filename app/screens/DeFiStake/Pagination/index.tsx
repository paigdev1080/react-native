import React from 'react'
import { FlatList } from 'react-native'

import { tickIcon } from 'assets/images'

import { Column, DashedLine, Icon, Text } from 'components/ui'

import { Container, LabelContainer, SeparatorContainer } from './styles'

type Props = {
  activeSlideIndex: number
  data: any
}

type ActiveIndicatorProps = {
  pageNumber: number
  title: string
}

function DeFiStakePagination({ activeSlideIndex, data }: Props) {
  const renderItem = ({ item, index }) => <Indicator pageNumber={index + 1} title={item.title} />

  const renderSeparator = () => (
    <SeparatorContainer>
      <DashedLine color="textSuccess" />
    </SeparatorContainer>
  )

  function Indicator({ pageNumber, title }: ActiveIndicatorProps) {
    return (
      <Column mb={4} alignCenter>
        <Container
          backgroundColor={
            pageNumber <= activeSlideIndex + 1
              ? 'screen.defiDetails.pagination.active.backgroundColor'
              : 'screen.defiDetails.pagination.inactive.backgroundColor'
          }
        >
          {pageNumber > activeSlideIndex ? (
            <Text
              color={pageNumber === activeSlideIndex + 1 ? 'textContrast' : 'textSuccess'}
              fontSize={0}
            >
              {pageNumber}
            </Text>
          ) : (
            <Icon glyph={tickIcon} size={12} tintColor="textContrast" />
          )}
        </Container>
        <LabelContainer>
          <Text
            color={pageNumber <= activeSlideIndex + 1 ? 'textPrimary' : 'textPlaceholder'}
            fontSize={0}
            numberOfLines={1}
            width={100}
            alignCenter
          >
            {title}
          </Text>
        </LabelContainer>
      </Column>
    )
  }

  return (
    <Column mx={5} my={7} alignCenter>
      <FlatList
        ItemSeparatorComponent={() => renderSeparator()}
        data={data}
        keyExtractor={(item) => item.title}
        renderItem={renderItem}
        scrollEnabled={false}
        horizontal
      />
    </Column>
  )
}

export default DeFiStakePagination
