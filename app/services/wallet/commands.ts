/* eslint max-classes-per-file: 0 */

import { CoinType } from '@trustwallet/wallet-core'
import URL from 'url-parse'

import { WalletError } from './errors'

export enum WalletCommand {
  androidTransaction = 'sdk_transaction',
  requestAccounts = 'sdk_get_accounts',
  signTransaction = 'sdk_sign',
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

  command: string = WalletCommand.requestAccounts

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
    this.callbackPath = callbackPath || WalletCommand.requestAccounts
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

export function parseURL(urlString: string): { id: string; result: string; error: string } {
  const url = URL(urlString, '', true)
  const id = url.query.id || ''

  let error = `${WalletError.invalidResponse}`
  let result = ''

  if (!id) {
    return { id, result, error }
  }

  error = url.query.error || WalletError.none

  if (id.startsWith('acc_')) {
    result = url.query.data || ''
  } else if (id.startsWith('msg_')) {
    result = url.query.signature || ''
  } else if (id.startsWith('tx_')) {
    result = url.query.data || url.query.transaction_hash || url.query.transaction_sign || ''
  }

  return { id, result, error }
}

export function processQuery(query: QueryItem[]): string {
  return query.map((pair) => `${pair.k}=${pair.v}`).join('&')
}

export class DAppMetadata {
  name: string

  url: string

  constructor(name: string, url: string) {
    this.name = name
    this.url = url
  }

  toQuery(): QueryItem[] {
    return [
      { k: 'meta.__name', v: 'dApp' },
      { k: 'meta.name', v: this.name },
      { k: 'meta.url', v: this.url },
    ]
  }
}

export class TransactionRequest implements Request {
  coin: string

  toAddress: string

  feePrice?: string

  feeLimit?: string

  amount: string

  meta?: string

  id: string

  command: string = WalletCommand.androidTransaction

  callbackScheme: string

  callbackPath: string

  confirmType: string

  constructor(
    coin: string,
    toAddress: string,
    amount: string,
    callbackScheme: string,
    send: boolean,
    callbackId: string,
    feePrice?: string,
    feeLimit?: string,
    meta?: string,
  ) {
    this.coin = coin
    this.toAddress = toAddress
    this.feePrice = feePrice
    this.feeLimit = feeLimit
    this.amount = amount
    this.meta = meta || ''
    this.callbackScheme = callbackScheme
    this.callbackPath = WalletCommand.signTransaction
    this.id = callbackId
    this.confirmType = send ? 'send' : 'sign'
  }

  toQuery(): QueryItem[] {
    const array: QueryItem[] = []

    array.push({ k: 'asset', v: `c${this.coin}` })
    array.push({ k: 'to', v: this.toAddress })
    array.push({ k: 'amount', v: this.amount })
    array.push({ k: 'action', v: 'transfer' })
    array.push({ k: 'confirm_type', v: this.confirmType })
    array.push({ k: 'callback', v: `${this.callbackScheme}://${this.callbackPath}` })
    array.push({ k: 'id', v: this.id })

    if (this.feePrice) {
      array.push({ k: 'fee_price', v: this.feePrice })
    }

    if (this.feeLimit) {
      array.push({ k: 'fee_limit', v: this.feeLimit })
    }

    if (this.meta) {
      array.push({ k: 'meta', v: this.meta })
    }

    return array
  }
}
