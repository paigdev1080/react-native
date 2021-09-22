import React from 'react'
import { StyleSheet } from 'react-native'
import { Pagination } from 'react-native-snap-carousel'

import { Column } from 'components/ui'

type Props = {
  activeSlideIndex: number
  length: number
}

function DeFiSwapPagination({ activeSlideIndex, length }: Props) {
  return (
    <Column>
      <Pagination
        activeDotIndex={activeSlideIndex}
        containerStyle={styles.paginationContainer}
        dotContainerStyle={styles.dotContainer}
        dotStyle={styles.dot}
        dotsLength={length}
        inactiveDotOpacity={1}
        inactiveDotScale={1}
        inactiveDotStyle={styles.inactiveDotStyle}
      />
    </Column>
  )
}

export default DeFiSwapPagination

// Temporary - Will be adjusted to support projects styling system
const styles = StyleSheet.create({
  inactiveDotStyle: {
    width: 16,
    height: 6,
    borderRadius: 10,
    marginRight: 8,
    backgroundColor: '#F6F6F6',
  },
  paginationContainer: {
    paddingLeft: 0,
    paddingRight: 0,
    paddingBottom: 0,
    paddingTop: 0,
  },
  dotContainer: {
    marginLeft: 0,
    marginRight: 0,
  },
  dot: {
    width: 30,
    height: 6,
    borderRadius: 10,
    marginRight: 8,
    backgroundColor: '#0073F7',
  },
})
