import React from 'react'
import { pick } from '@styled-system/props'
import { MarginProps, PaddingProps } from 'styled-system'

import map from 'lodash/map'
import noop from 'lodash/noop'
import range from 'lodash/range'

import { Row } from 'components/ui/View'

import { Dot, Item } from './styles'

type Props = MarginProps &
  PaddingProps & {
    activeIndex?: number
    count?: number
    secondary?: boolean
    onItemPress?: (item: number) => void
  }

function PageControl({ activeIndex, count, secondary, onItemPress, ...rest }: Props) {
  return (
    <Row {...pick(rest)}>
      {map(range(count ?? 0), (item) => (
        <Item
          key={item}
          onPress={() => {
            onItemPress?.(item)
          }}
        >
          <Dot active={item === activeIndex} secondary={secondary} />
        </Item>
      ))}
    </Row>
  )
}

PageControl.defaultProps = {
  activeIndex: 0,
  secondary: undefined,
  onItemPress: noop,
}

export default PageControl
