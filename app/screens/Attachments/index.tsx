import React, { useCallback, useEffect, useMemo, useState } from 'react'
import { useQuery } from '@apollo/client'
import { useNavigation } from '@react-navigation/native'
import { StackScreenProps } from '@react-navigation/stack'

import attachmentsQuery from 'graphql/queries/chat/attachments.graphql'

import { useScopedI18n } from 'services/i18n'

import { SectionControl } from 'components/blocks'
import { AttachmentListItem } from 'components/blocks/ListItems'
import { Column, HeaderButton, Text } from 'components/ui'

import GridSection from './GridSection'
// import SectionHeader from './SectionHeader'
import { SectionList } from './styles'
import { isGroupedSection, prepareListData, Section, SectionAttachmentKinds } from './utils'

type Props = StackScreenProps<Record<string, any | undefined>, string>

// TODO: put section headers back
function AttachmentsScreen({ route }: Props) {
  const [section, setSection] = useState(Section.Photo)

  const channelId = route?.params?.channelId

  const { data } = useQuery(attachmentsQuery, {
    variables: { channelId, first: 20, kind: SectionAttachmentKinds[section] },
    skip: !channelId,
  })

  const navigation = useNavigation()
  const s = useScopedI18n('screen.attachments')

  useEffect(() => {
    navigation.setOptions({
      renderAccessory: () => (
        <HeaderButton width={50}>
          <Text color="textContrast" numberOfLines={1} medium>
            Select
          </Text>
        </HeaderButton>
      ),
    })
  }, [navigation])

  const sectionItems = useMemo(
    () => [
      { label: s('section.photo'), value: Section.Photo },
      { label: s('section.video'), value: Section.Video },
      { label: s('section.gif'), value: Section.GIF },
      { label: s('section.links'), value: Section.Links },
    ],
    [s],
  )

  const listData = useMemo(
    () => prepareListData(data?.attachments?.entities ?? [], isGroupedSection(section)),
    [data, section],
  )

  const keyExtractor = useCallback(
    (item) => (isGroupedSection(section) ? item.data?.[0]?.id : item.id),
    [section],
  )

  const renderItem = useCallback(
    ({ item }) => {
      if (isGroupedSection(section)) {
        return <GridSection items={item} />
      }

      return <AttachmentListItem attachment={item} dimensions={{ size: 80 }} />
    },
    [section],
  )

  // const renderSectionHeader = useCallback(
  //   ({ section: listSection }) => <SectionHeader title={listSection.title} />,
  //   [],
  // )

  return (
    <Column stretch>
      <SectionControl
        items={sectionItems}
        selectedValue={section}
        onChange={setSection as () => void}
      />
      <SectionList keyExtractor={keyExtractor} px={5} renderItem={renderItem} sections={listData} />
    </Column>
  )
}

export default AttachmentsScreen
