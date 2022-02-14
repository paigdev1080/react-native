import React, { useEffect, useMemo, useState } from 'react'
import { useQuery } from '@apollo/client'
import { useNavigation } from '@react-navigation/native'
import { StackScreenProps } from '@react-navigation/stack'

import searchChannelsQuery from 'graphql/queries/chat/searchChannels.graphql'

import { ChatChannelKind } from 'constants/values'

import Utils from 'utils'

import { ChannelSearchResultList, SearchInput } from 'components/blocks'

type SearchChannelsData = {
  searchChannels?: Api.Cursored<Api.ChatChannel>
}

type Props = StackScreenProps<Record<string, any | undefined>, string> & {
  onPick?: (channel: Api.ChatChannel) => void
}

function ChannelSearchScreen({ onPick }: Props) {
  const navigation = useNavigation()
  const [value, setValue] = useState('')

  const { data } = useQuery<SearchChannelsData>(searchChannelsQuery, {
    variables: { limit: 5, name: value, kind: ChatChannelKind.Broadcast },
    fetchPolicy: 'network-only',
    skip: value === '',
  })

  useEffect(() => {
    navigation.setOptions({
      renderContent: () => (
        <SearchInput
          format={Utils.String.noSpaces}
          placeholder="Search" // TODO: localize
          stretch
          onChange={(nextValue: string) => {
            setValue(nextValue)
          }}
        />
      ),
    })
  }, [navigation])

  return <ChannelSearchResultList channels={data?.searchChannels?.rows} onChannelPress={onPick} />
}

export default ChannelSearchScreen
