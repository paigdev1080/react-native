import React, { useCallback, useMemo } from 'react'

import map from 'lodash/map'

import Utils from 'utils'

import { Column } from 'components/ui/View'

import { Tab } from './index.types'
import TabsItem from './Item'
import { Container, TabsItemSeparator } from './styles'

type Props = {
  activeId: Tab['id']
  stretch?: boolean
  tabs: Tab[]
  onChangeTab: (id: Tab['id']) => void
}

function Tabs({ tabs, activeId, stretch, onChangeTab }: Props) {
  const renderTab = useCallback(
    (tabItem) => (
      <TabsItem
        active={tabItem.id === activeId}
        key={tabItem.id}
        stretch={stretch}
        tab={tabItem}
        onChange={onChangeTab}
      />
    ),
    [activeId, stretch, onChangeTab],
  )

  const renderItemSeparator = useCallback(
    ({ id }) => (
      <Column key={`tabsItemSeparator-${id}`} justifyCenter>
        <TabsItemSeparator />
      </Column>
    ),
    [],
  )

  const tabListEl = useMemo(
    () =>
      Utils.Presentational.getListWithSeparators(map(tabs, renderTab), {
        renderSeparator: renderItemSeparator,
      }),
    [tabs, renderTab, renderItemSeparator],
  )

  return (
    <Container p={4} stretch={stretch}>
      {tabListEl}
    </Container>
  )
}

Tabs.defaultProps = {
  stretch: undefined,
}

export default Tabs
