import axios from 'axios'

import Config from 'config/services'

const GIPHY_API_URL = 'https://api.giphy.com/v1/gifs/search'

function searchGifs(query) {
  return axios
    .get(GIPHY_API_URL, {
      params: {
        q: query,
        api_key: Config.giphy.apiKey,
      },
    })
    .then(({ data: responseData }) => {
      const { data } = responseData

      return data.map(({ id, images }) => ({
        id,
        images,
      }))
    })
}

export { searchGifs }
