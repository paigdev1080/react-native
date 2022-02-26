import React, { useCallback, useMemo, useState } from 'react'
import { useMutation, useQuery } from '@apollo/client'

import declineRequestMutation from 'graphql/mutations/declineRequest.graphql'
import requestsQuery from 'graphql/queries/requests.graphql'

import { Direction } from 'constants/enums'
import { RequestState } from 'constants/values'

import { RequestListItem } from 'components/blocks/ListItems'
import { ActionSheet } from 'components/new/ui'
import { RefreshControl, Text } from 'components/ui'

import { FlatList, ItemSeparator } from './styles'

enum Option {
  Accept = 1,
  Decline,
}

type Props = {
  onAccept?: (request: Api.Request) => void
}

// TODO: localize
function WalletScreenHeaderRequests({ onAccept }: Props) {
  const [refreshing, setRefreshing] = useState(false)
  const [actionSheetVisible, setActionSheetVisible] = useState(false)
  const [currentRequest, setCurrentRequest] = useState<Api.Request | undefined>(undefined)

  const [declineRequest] = useMutation(declineRequestMutation)
  const { data, loading, refetch } = useQuery(requestsQuery, {
    variables: { limit: 1000, direction: Direction.incoming, state: RequestState.Pending },
  })

  const actionSheetOptions = useMemo(
    () => [
      {
        id: Option.Accept,
        title: 'Accept',
      },
      {
        id: Option.Decline,
        title: 'Decline',
      },
    ],
    [],
  )

  const handleRefresh = useCallback(async () => {
    setRefreshing(true)
    await refetch()
    setRefreshing(false)
  }, [refetch])

  const handleItemPress = useCallback((item) => {
    setCurrentRequest(item)
    setActionSheetVisible(true)
  }, [])

  const handleAccept = useCallback(() => {
    if (!currentRequest) return

    onAccept?.(currentRequest)
    setCurrentRequest(undefined)
  }, [currentRequest, onAccept])

  const handleDecline = useCallback(async () => {
    if (!currentRequest) return

    await declineRequest({ variables: { id: currentRequest.id } })
    await refetch()
    setCurrentRequest(undefined)
  }, [currentRequest, declineRequest, refetch])

  const handleActionSheetClose = useCallback(
    (optionId) => {
      setActionSheetVisible(false)
      switch (optionId) {
        case Option.Accept:
          handleAccept()
          break
        case Option.Decline:
          handleDecline().then()
          break
        default:
          break
      }
    },
    [handleAccept, handleDecline],
  )

  return (
    <>
      <FlatList
        ItemSeparatorComponent={ItemSeparator}
        ListEmptyComponent={
          loading ? (
            <Text mt={7} alignCenter semiBold>
              Loading...
            </Text>
          ) : (
            <Text mt={7} alignCenter semiBold>
              No requests
            </Text>
          )
        }
        data={data?.requests?.rows}
        pt={2}
        refreshControl={<RefreshControl refreshing={refreshing} onRefresh={handleRefresh} />}
        renderItem={({ item }) => (
          <RequestListItem
            request={item as Api.Request}
            onPress={() => {
              handleItemPress(item)
            }}
          />
        )}
      />
      <ActionSheet
        options={actionSheetOptions}
        title="Request"
        visible={actionSheetVisible}
        onClose={handleActionSheetClose}
      />
    </>
  )
}

WalletScreenHeaderRequests.defaultProps = {
  onAccept: undefined,
}

export default WalletScreenHeaderRequests
