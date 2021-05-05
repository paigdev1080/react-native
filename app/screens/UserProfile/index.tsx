import React from 'react'
import { StackScreenProps } from '@react-navigation/stack'

import { bellIcon, blockIcon, pencilIcon, peopleIcon, trashBinIcon } from 'assets/images'

import { useScopedI18n } from 'services/i18n'

import { Column, Icon, ScrollView, Text } from 'components/ui'

import Option from './Option'

type Props = StackScreenProps<Record<string, any | undefined>, string>

function UserProfileScreen(props: Props) {
  const s = useScopedI18n('screen.userProfile')

  return (
    <ScrollView py={11}>
      <Text color="userProfile.section.color" mb={3} mx={6} semiBold>
        {s('phrase.activities')}
      </Text>

      <Option
        renderIcon={() => <Icon glyph={peopleIcon} height={14} width={22} />}
        title={s('button.createGroup', {
          nickname: 'MOCK NICKNAME',
        })}
      />

      <Option
        renderIcon={() => <Icon glyph={pencilIcon} size={19} />}
        title={s('button.changeNickname', {
          nickname: 'MOCK NICKNAME',
        })}
      />

      <Option
        renderIcon={() => <Icon glyph={bellIcon} size={20} />}
        title={s('button.notifications')}
      />

      <Column backgroundColor="userProfile.separator.bg" height={1} mx={5} my={3} width="100%" />

      <Option
        renderIcon={() => <Icon glyph={trashBinIcon} height={20} width={14} />}
        title={s('button.deleteConversation')}
      />

      <Option
        renderIcon={() => <Icon glyph={blockIcon} size={20} />}
        title={s('button.blockContact')}
      />
    </ScrollView>
  )
}

export default UserProfileScreen
