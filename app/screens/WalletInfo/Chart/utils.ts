import { useEffect, useMemo, useState } from 'react'
import { useLazyQuery } from '@apollo/client'
import { DateTime } from 'luxon'

import forEachRight from 'lodash/forEachRight'

import transactionsQuery from 'graphql/queries/transactions.graphql'

import { useApp } from 'services/app'
import useWalletBalance from 'services/wallet/balance'

type ProcessedDataItem = {
  x: number
  y: number
}

class DefaultProcessedDataDomain {
  min = 0

  max = 0

  constructor() {
    this.min = 0
    this.max = 0
  }
}

export enum Interval {
  oneHour = 1,
  oneDay = 24,
  sevenDays = 7 * 24,
  thirtyDays = 30 * 24,
  ninetyDays = 90 * 24,
  oneYear = -1,
  all = -2,
}

export function fromDate(interval: Interval) {
  switch (interval) {
    case Interval.oneHour:
    case Interval.oneDay:
      return DateTime.local().minus({ hours: interval })
    case Interval.sevenDays:
    case Interval.thirtyDays:
    case Interval.ninetyDays:
      return DateTime.local().minus({ hours: interval }).startOf('day')
    case Interval.oneYear:
      return DateTime.local().minus({ year: 1 }).startOf('day')
    case Interval.all:
      // NOTE: app is going to be released mid May 2021
      return DateTime.fromISO('2021-01-01').startOf('day')
    default:
      return DateTime.local()
  }
}

export function processData(
  transactions?: Api.Transaction[],
  endBalance?: number,
  userId?: string,
) {
  if (!transactions || transactions.length === 0 || !endBalance || !userId) return undefined

  const transactionsCount = transactions.length
  const xDomain = new DefaultProcessedDataDomain()
  const yDomain = new DefaultProcessedDataDomain()
  let resultData: ProcessedDataItem[] = []
  let balanceDiff = 0

  forEachRight(transactions, (transaction, index) => {
    const x = DateTime.fromISO(transaction.createdAt).toSeconds()
    const y = endBalance - balanceDiff
    const multiplier = transaction.toUserId === userId ? 1 : -1

    if (index === transactionsCount - 1) {
      xDomain.max = x
    }
    if (index === 0) {
      xDomain.min = x
    }

    yDomain.max = Math.max(yDomain.max, y)
    resultData = [{ x, y }].concat(resultData)

    balanceDiff -= multiplier * transaction.amount
  })

  // NOTE: hotfix for chart not being able to display single record
  if (resultData.length === 1) {
    xDomain.min -= 1

    const record = resultData[0]
    resultData = [
      {
        x: record.x - 1,
        y: record.y,
      },
      record,
    ]
  }
  // --

  return { data: resultData, xDomain, yDomain }
}

export function useChartData(interval: Interval, wallet?: Api.Wallet) {
  const [dataLoaded, setDataLoaded] = useState(false)

  const [loadTransactions, { data: transactionsData, loading }] = useLazyQuery(transactionsQuery, {
    onCompleted: () => {
      setDataLoaded(true)
    },
  })
  const { viewer } = useApp()
  const { balance } = useWalletBalance(wallet)

  useEffect(() => {
    if (!wallet) return

    loadTransactions({
      variables: {
        from: fromDate(interval).toISO(),
        coin: wallet.coin,
        sort: [{ column: 'createdAt', order: 'asc' }],
        limit: 10000,
      },
    })
  }, [interval, loadTransactions, wallet])

  const data = useMemo(
    () => processData(transactionsData?.transactions?.rows, balance, viewer?.id),
    [balance, transactionsData, viewer],
  )

  return { data, dataLoaded, loading }
}
