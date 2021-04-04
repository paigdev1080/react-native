import { User } from 'types/graphql'

import StringUtils from './string'

const formatFullName = (user?: User, fallback = 'Incognito') => {
  const firstName = user?.profile.firstName || ''
  const lastName = user?.profile.lastName || ''

  if (firstName && lastName) {
    return StringUtils.sanitize(`${firstName} ${lastName}`)
  }

  return user?.primaryEmailCredential?.email || fallback
}

export default {
  formatFullName,
}
