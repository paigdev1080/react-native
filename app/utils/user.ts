import StringUtils from './string'

const formatFullName = (user?: Api.User, fallback = 'Incognito') => {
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
