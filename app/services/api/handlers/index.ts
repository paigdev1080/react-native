import uploader from './uploader'

export default function handlers(apiCall) {
  return {
    uploader: uploader(apiCall),
  }
}
