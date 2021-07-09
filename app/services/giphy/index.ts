import axios from 'axios'
import Secrets from 'react-native-config'

function searchGifs(query) {
  return axios
    .get(Secrets.GIPHY_MAIN_URL, {
      params: {
        q: query,
        api_key: Secrets.GIPHY_API_KEY,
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
