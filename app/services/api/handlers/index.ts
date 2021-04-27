import auth from './auth'
import uploader from './uploader'

export default function handlers(apiCall) {
  return {
    auth: auth(apiCall),
    uploader: uploader(apiCall),
  }
}
