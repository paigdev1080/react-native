import React, { ElementRef, useCallback, useMemo, useRef, useState } from 'react'
import { useMutation, useQuery } from '@apollo/client'

import declineRequestMutation from 'graphql/mutations/declineRequest.graphql'
import requestsQuery from 'graphql/queries/requests.graphql'

import { Direction, RequestState } from 'constants/enums'

import { RequestListItem } from 'components/blocks/ListItems'
import { ActionSheet, RefreshControl, Text } from 'components/ui'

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
  const actionSheetRef = useRef<ElementRef<typeof ActionSheet>>(null)
  const [refreshing, setRefreshing] = useState(false)
  const [currentRequest, setCurrentRequest] = useState<Api.Request | undefined>(undefined)

  const [declineRequest] = useMutation(declineRequestMutation)
  const { data, loading, refetch } = useQuery(requestsQuery, {
    variables: { limit: 1000, direction: Direction.incoming, state: RequestState.pending },
  })

  const handleRefresh = useCallback(async () => {
    setRefreshing(true)
    await refetch()
    setRefreshing(false)
  }, [refetch])

  const handleItemPress = useCallback((item) => {
    setCurrentRequest(item)
    actionSheetRef.current?.show()
  }, [])

  const actionSheetOptions = useMemo(
    () => [
      {
        label: 'Accept',
        value: Option.Accept,
        onPress: () => {
          if (!currentRequest) return

          onAccept?.(currentRequest)
          setCurrentRequest(undefined)
        },
      },
      {
        label: 'Decline',
        value: Option.Decline,
        onPress: async () => {
          if (!currentRequest) return

          await declineRequest({ variables: { id: currentRequest.id } })
          await refetch()
          setCurrentRequest(undefined)
        },
      },
    ],
    [currentRequest, declineRequest, refetch, onAccept],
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
      <ActionSheet options={actionSheetOptions} ref={actionSheetRef} title="Request" />
    </>
  )
}

WalletScreenHeaderRequests.defaultProps = {
  onAccept: undefined,
}

export default WalletScreenHeaderRequests
