import t from 'services/i18n'

export function formatMessage(code: string) {
  return t(`data.error.${code}`, {
    defaults: [{ scope: 'data.error.generic' }],
    info: code, // TODO: disable codes for generic errors on production
  })
}

export default {
  formatMessage,
}
