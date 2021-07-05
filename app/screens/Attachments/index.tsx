import React, { useCallback, useEffect, useMemo, useState } from 'react'
import { useQuery } from '@apollo/client'
import { useNavigation } from '@react-navigation/native'
import { StackScreenProps } from '@react-navigation/stack'

import attachmentsQuery from 'graphql/queries/chat/attachments.graphql'

import { ChatAttachmentKind } from 'constants/enums'

import { useScopedI18n } from 'services/i18n'

import { SectionControl } from 'components/blocks'
import { AttachmentListItem } from 'components/blocks/ListItems'
import { Column, HeaderButton, Text } from 'components/ui'

import GridSection from './GridSection'
import SectionHeader from './SectionHeader'
import { SectionList } from './styles'

type Props = StackScreenProps<Record<string, any | undefined>, string>

enum Section {
  Photo = 0,
  Video,
  GIF,
  Links,
}

const SectionAttachmentKinds = {
  [Section.Photo]: ChatAttachmentKind.Image,
  [Section.Video]: ChatAttachmentKind.Video,
  [Section.GIF]: ChatAttachmentKind.Animation,
  [Section.Links]: ChatAttachmentKind.Link,
}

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

  const listData = useMemo(() => [{ title: 'First', data: data?.attachments?.entities ?? [] }], [
    data,
  ])

  const renderItem = useCallback(
    ({ item, section: listSection }) => {
      if (section === Section.Photo || section === Section.Video) {
        return <GridSection items={listSection.data} />
      }

      return <AttachmentListItem attachment={item} dimensions={{ size: 80 }} />
    },
    [section],
  )

  const renderSectionHeader = useCallback(
    ({ section: listSection }) => <SectionHeader title={listSection.title} />,
    [],
  )

  return (
    <Column stretch>
      <SectionControl
        items={sectionItems}
        selectedValue={section}
        onChange={setSection as () => void}
      />
      <SectionList
        px={5}
        renderItem={renderItem}
        renderSectionHeader={renderSectionHeader}
        sections={listData}
      />
    </Column>
  )
}

export default AttachmentsScreen
