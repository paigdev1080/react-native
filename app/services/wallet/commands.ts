/* eslint max-classes-per-file: 0 */

import { CoinType } from '@trustwallet/wallet-core'

export enum WalletCommand {
  RequestAccounts = 'sdk_get_accounts',
}

export interface Request {
  id: string
  command: string
  callbackScheme: string
  callbackPath: string
  toQuery(): QueryItem[]
}

class QueryItem {
  k: string

  v: string

  constructor(k: string, v: string) {
    this.k = k
    this.v = v
  }
}

export class AccountsRequest implements Request {
  id: string

  command: string = WalletCommand.RequestAccounts

  coins: CoinType[]

  callbackScheme: string

  callbackPath: string

  constructor(
    coins: CoinType[],
    callbackId: string,
    callbackScheme?: string,
    callbackPath?: string,
  ) {
    this.coins = coins
    this.callbackScheme = callbackScheme || ''
    this.callbackPath = callbackPath || WalletCommand.RequestAccounts
    this.id = callbackId
  }

  toQuery(): QueryItem[] {
    const array: QueryItem[] = []

    if (this.coins.length > 0) {
      this.coins.forEach((coin, index) => {
        array.push({ k: `coins.${index}`, v: `${coin}` })
      })
    } else {
      return []
    }

    if (this.callbackScheme.length > 0) {
      array.push({ k: 'app', v: this.callbackScheme })
      array.push({ k: 'callback', v: this.callbackPath })
    }
    array.push({ k: 'id', v: this.id })
    return array
  }
}

export function getURL(request: Request, scheme: string): string {
  const query = processQuery(request.toQuery())

  return `${scheme + request.command}?${query}`
}

export function processQuery(query: QueryItem[]): string {
  return query.map((pair) => `${pair.k}=${pair.v}`).join('&')
}
