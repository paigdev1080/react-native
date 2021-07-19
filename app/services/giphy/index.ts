import axios from 'axios'

import Config from 'config/services'

const GIPHY_API_URL = 'https://api.giphy.com/v1/gifs'

type Options = {
  limit?: number
}
type Item = {
  id: string
  url: string
  urlSmall?: string
  urlMedium?: string
}

function processResponse(response): Item[] | undefined {
  return response?.data?.data?.map((item) => ({
    id: item.id,
    url: item.images.original.url,
    urlSmall: item.images.downsized_small.url,
    urlMedium: item.images.downsized_medium.url,
  }))
}

function search(query: string, options?: Options): Promise<Item[] | undefined> {
  return axios
    .get(`${GIPHY_API_URL}/search`, {
      params: {
        ...options,
        api_key: Config.giphy.apiKey,
        q: query,
      },
    })
    .then((response) => processResponse(response))
}

function trending(options?: Options): Promise<Item[] | undefined> {
  return axios
    .get(`${GIPHY_API_URL}/trending`, {
      params: {
        ...options,
        api_key: Config.giphy.apiKey,
      },
    })
    .then((response) => processResponse(response))
}

export default { search, trending }
export { Item }
