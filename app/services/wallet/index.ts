import { Linking } from 'react-native'

import ServicesConfig from 'config/services'

import Utils from 'utils'

import {
  AccountsRequest,
  getURL,
  parseURL,
  Request,
  TransactionRequest,
  WalletCommand,
} from './commands'
import { toString as errorToString, WalletError } from './errors'

class Wallet {
  scheme = {
    app: ServicesConfig.linkingScheme.deep,
    wallet: ServicesConfig.linkingScheme.wallet,
  }

  resolvers: { [key: string]: (value: string) => void } = {}

  rejectors: { [key: string]: (value: Record<string, any>) => void } = {}

  constructor() {
    this.start()
  }

  public start() {
    Linking.addEventListener('url', this.handleOpenURL)
  }

  public cleanup() {
    Linking.removeEventListener('url', this.handleOpenURL)
  }

  public installed(): Promise<boolean> {
    const testUrl = this.walletUrl(WalletCommand.requestAccounts)
    return Linking.canOpenURL(testUrl)
  }

  public async requestAccounts(coins: App.TWCoin[]): Promise<string[]> {
    const request = new AccountsRequest(coins, Wallet.uniqueId('acc_'), this.scheme.app)

    try {
      return (await this.sendRequest(request)).split(',')
    } catch (e) {
      return []
    }
  }

  private walletUrl = (path?: string): string => `${this.scheme.wallet}://${path || ''}`

  static uniqueId = (prefix?: string): string => (prefix || '') + Utils.String.uuidv4()

  private handleOpenURL = (event: { url: string }) => {
    const response = parseURL(event.url)
    const resolver = this.resolvers[response.id]
    const rejector = this.rejectors[response.id]

    if (!resolver || !rejector) {
      return
    }

    if (response.error !== WalletError.none) {
      rejector({
        error: response.error,
        message: errorToString(response.error),
      })
    } else {
      resolver(response.result)
    }

    delete this.resolvers[response.id]
    delete this.rejectors[response.id]
  }

  private sendRequest(request: Request): Promise<string> {
    return this.installed().then(
      (result) =>
        new Promise<string>((resolve, reject) => {
          if (result) {
            this.resolvers[request.id] = resolve
            this.rejectors[request.id] = reject
            const url = getURL(request, this.walletUrl())
            Linking.openURL(url)
          } else {
            // eslint-disable-next-line prefer-promise-reject-errors
            reject({
              error: WalletError.notInstalled,
              message: errorToString(WalletError.notInstalled),
            })
          }
        }),
    )
  }

  public signTransaction(
    signingInput: Record<string, any>,
    coin: App.TWCoin,
    send = false,
  ): Promise<string> {
    const request = new TransactionRequest(
      coin.toString(),
      signingInput.toAddress,
      signingInput.amount || 0,
      this.scheme.app,
      send,
      Wallet.uniqueId('tx_'),
      signingInput.feePrice,
      signingInput.feeLimit,
    )

    return this.sendRequest(request)
  }
}

export default new Wallet()
