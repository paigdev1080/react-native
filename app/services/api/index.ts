import axios, { AxiosError, AxiosRequestConfig, AxiosResponse, Method } from 'axios'
import qs from 'qs'

import forEach from 'lodash/forEach'
import merge from 'lodash/merge'

import ServicesConfig from 'config/services'

import { selectAccessToken } from 'services/store/session'

import Utils from 'utils'

import createHandlers from './handlers'

type Options = {
  data?: Record<string, string | number>
  file?: any
  method?: Method
  headers?: any
  baseURL?: string
  endpoint?: string
}

const DEFAULT_OPTIONS = {
  baseURL: ServicesConfig.api.mainRequestUrl,
  endpoint: '',
  authorizationRequired: false,
}

type SuccessResponse = {
  ok: true
  [key: string]: unknown
}

const buildSuccessResponse = (body: Record<string, unknown>): SuccessResponse => ({
  ok: true,
  ...body,
})

type FailureResponse = {
  ok: false
  httpCode?: number
  networkFailure: boolean
  message: string | null
}

const buildFailureResponse = (error: AxiosError): FailureResponse => ({
  ok: false,
  httpCode: error.response?.status,
  networkFailure: !error.response?.status,
  message: Utils.Api.formatErrorResponseMessage(error.response),
})

function paramsSerializer(params) {
  return qs.stringify(params, { arrayFormat: 'brackets' })
}

const getRequester = ({
  data,
  file,
  method,
  headers,
  baseURL,
  endpoint: url,
}: Options): Promise<AxiosResponse> => {
  const config: Partial<AxiosRequestConfig> = {
    baseURL,
    url,
    headers,
    paramsSerializer,
    method,
  }

  if (data) {
    config.data = data
  }
  if (file) {
    const form = new FormData()

    forEach(config.data, (item, key) => {
      form.append(key, item)
    })

    form.append('file', file)
    config.data = form
  }

  return axios(config)
}

type RequestResolve = (response: SuccessResponse | FailureResponse) => void

/// AAAAAAAAAAAAAAA)($@ IU){ S{IUNB{UIOB
type ApiCall = (dirtyOptions: Partial<Options>) => Promise<SuccessResponse | FailureResponse>

export default function createApi() {
  const request = (options: Options, resolve: RequestResolve) => {
    getRequester(options)
      .then((response: AxiosResponse) => {
        requestAnimationFrame(() => {
          // NOTE: might be a good idea for handlers to have their own response parsers
          // with fallback to default
          resolve(buildSuccessResponse(response.data))
        })
      })
      .catch((error) => resolve(buildFailureResponse(error)))
  }

  const apiCall: ApiCall = (dirtyOptions) =>
    new Promise((resolve) => {
      const options = merge(DEFAULT_OPTIONS, dirtyOptions)

      if (options.authorizationRequired) {
        const accessToken = selectAccessToken()

        options.headers = {
          ...options.headers,
          Authorization: accessToken ? `Bearer ${accessToken}` : null,
        }
      }

      request(options, resolve)
    })

  return createHandlers(apiCall)
}
