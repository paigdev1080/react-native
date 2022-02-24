import React, { useCallback, useEffect, useMemo, useState } from 'react'
import { useMutation, useQuery } from '@apollo/client'
import { useNavigation } from '@react-navigation/native'
import { StackScreenProps } from '@react-navigation/stack'

import deleteAttachmentsMutation from 'graphql/mutations/chat/deleteAttachments.graphql'
import attachmentsQuery from 'graphql/queries/chat/attachments.graphql'
import ChatAttachmentUpdater from 'graphql/updaters/chatAttachment'

import { ChatAttachmentKind } from 'constants/enums'

import { useApp } from 'services/app'
import t, { useScopedI18n } from 'services/i18n'
import { showError } from 'services/toast'

import Utils from 'utils'

import { AttachmentModal, SectionControl } from 'components/blocks'
import { AttachmentListItem } from 'components/blocks/ListItems'
import { Button, Column, HeaderButton, RefreshControl, Text } from 'components/ui'

import GridSection from './GridSection'
import ItemSeparator from './ItemSeparator'
import { SectionList } from './styles'
import { isGroupedSection, prepareListData, Section, SectionAttachmentKinds } from './utils'

type Props = StackScreenProps<Record<string, any | undefined>, string> & {
  onURLPresent?: (url: string) => void
}

const DATA_BATCH_SIZE = 120

// TODO: put section headers back
// TODO: use deletion from services/data
function AttachmentsScreen({ route, onURLPresent }: Props) {
  const [loading, setLoading] = useState(false)
  const [refreshing, setRefreshing] = useState(false)
  const [selecting, setSelecting] = useState(false)
  const [selectedIds, setSelectedIds] = useState(new Set<string>())
  const [section, setSection] = useState(Section.Photo)
  const [modalAttachment, setModalAttachment] = useState<Api.ChatAttachment | undefined>(undefined)

  const channelId = route?.params?.channelId

  const [deleteAttachments] = useMutation(deleteAttachmentsMutation)
  const { data, refetch } = useQuery(attachmentsQuery, {
    variables: { channelId, limit: DATA_BATCH_SIZE, kind: SectionAttachmentKinds[section] },
    skip: !channelId,
    fetchPolicy: 'network-only',
  })

  const navigation = useNavigation()
  const { viewer } = useApp()
  const s = useScopedI18n('screen.attachments')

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

  const deleteButtonTitle = useMemo(
    () => s(selectedIds.size ? 'button.deleteCount' : 'button.delete', { count: selectedIds.size }),
    [s, selectedIds],
  )

  const keyExtractor = useCallback(
    (item) => (isGroupedSection(section) ? item.data?.[0]?.id : item.id),
    [section],
  )

  const handleItemPress = useCallback(
    (attachment: Api.ChatAttachment) => {
      if (selecting) {
        if (attachment.message.userId !== viewer?.id) return

        const updatedSet = new Set(selectedIds)
        if (updatedSet.has(attachment.id)) {
          updatedSet.delete(attachment.id)
        } else {
          updatedSet.add(attachment.id)
        }
        setSelectedIds(updatedSet)
        return
      }

      if (attachment.kind === ChatAttachmentKind.Link) {
        onURLPresent?.(attachment.content.url)
      } else {
        setModalAttachment(attachment)
      }
    },
    [selecting, selectedIds, viewer, onURLPresent],
  )

  const renderItem = useCallback(
    ({ item }) => {
      if (isGroupedSection(section)) {
        return (
          <GridSection
            items={item}
            selectedIds={selectedIds}
            selecting={selecting}
            onPress={handleItemPress}
          />
        )
      }

      return (
        <AttachmentListItem
          attachment={item}
          selected={selectedIds.has(item.id)}
          selecting={selecting && item.message.userId === viewer?.id}
          transparentBackground
          onPress={() => {
            handleItemPress(item)
          }}
        />
      )
    },
    [handleItemPress, section, selecting, selectedIds, viewer],
  )

  const ItemSeparatorComponent = useMemo(() => {
    if (isGroupedSection(section)) return undefined

    return ItemSeparator
  }, [section])

  const handleRefresh = useCallback(async () => {
    setRefreshing(true)
    await refetch({ limit: DATA_BATCH_SIZE })
    setRefreshing(false)
  }, [refetch])

  const handleDelete = useCallback(async () => {
    if (!selectedIds.size) return

    try {
      setLoading(true)
      // TODO: pass all ids into 'deleteAttachments' mutation at once
      await Utils.Promise.forEachPromise(Array.from(selectedIds), async (id) => {
        await deleteAttachments({
          variables: { ids: [id] },
          update: ChatAttachmentUpdater.evict(id),
        })
      })
      setSelectedIds(new Set<string>())
      setSelecting(false)
    } catch (error: any) {
      showError({
        title: t('common.toastMessage.error.title'),
        message: Utils.Error.formatMessage(error.message),
      })
    } finally {
      setLoading(false)
    }
  }, [deleteAttachments, selectedIds])

  useEffect(() => {
    navigation.setOptions({
      renderAccessory: () => (
        <HeaderButton
          disabled={loading}
          mt="11px"
          width={50}
          onPress={() => {
            if (selecting) {
              setSelectedIds(new Set<string>())
            }

            setSelecting(!selecting)
          }}
        >
          <Text color="textContrast" numberOfLines={1} medium>
            {s(selecting ? 'header.cancel' : 'header.select')}
          </Text>
        </HeaderButton>
      ),
    })
  }, [loading, navigation, s, selecting])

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
      <SectionList
        ItemSeparatorComponent={ItemSeparatorComponent}
        keyExtractor={keyExtractor}
        px={5}
        py={3}
        refreshControl={<RefreshControl refreshing={refreshing} onRefresh={handleRefresh} />}
        renderItem={renderItem}
        sections={listData}
      />
      {selecting && (
        <Button
          disabled={!selectedIds.size}
          loading={loading}
          mb={3}
          mx={5}
          title={deleteButtonTitle}
          onPress={handleDelete}
        />
      )}
      <AttachmentModal
        attachment={modalAttachment}
        visible={!!modalAttachment}
        onHide={() => {
          setModalAttachment(undefined)
        }}
      />
    </Column>
  )
}

export default AttachmentsScreen
