import { useCallback, useMemo } from 'react'
import { useMutation } from '@apollo/client'
import { useWalletConnect as useDAppWalletConnect } from '@walletconnect/react-native-dapp'
import { ITxData } from '@walletconnect/types'
import { DateTime } from 'luxon'

import keyBy from 'lodash/keyBy'

import addWalletsMutation from 'graphql/mutations/addWallets.graphql'
import meQuery from 'graphql/queries/me.graphql'
import walletsQuery from 'graphql/queries/wallets.graphql'

import ServicesConfig from 'config/services'

import { Coin } from 'constants/enums'
import { BSC_CHAIN_ID } from 'constants/values'
import { COIN } from 'constants/wallet'

import { useApp } from 'services/app'
import TokensService from 'services/tokens'
import web3 from 'services/web3'
import { CAKE, CakeVault, getCAKEInfo, PancakeRouter, USDT } from 'services/web3/contracts'

import Utils from 'utils'

function useWalletConnect() {
  const connector = useDAppWalletConnect()

  const [addWallets] = useMutation(addWalletsMutation, {
    refetchQueries: [{ query: meQuery }, { query: walletsQuery }],
  })

  const { viewer } = useApp()

  // TODO: temp solution
  const address = useMemo(() => Utils.User.getWallet(viewer, Coin.BEP20USDT)?.address ?? '', [
    viewer,
  ])
  // --

  const connect = useCallback(async () => {
    if (connector.connected) {
      return connector.accounts
    }

    const result = await connector.connect({ chainId: BSC_CHAIN_ID })
    if (result.chainId !== BSC_CHAIN_ID) {
      await connector.killSession()
      throw new Error('Wrong chain ID') // TODO: use error code
    }

    return result.accounts
  }, [connector])

  const disconnect = useCallback(async () => {
    if (!connector.connected) return

    await connector.killSession()
  }, [connector])

  // TODO: not the best place. extract later
  // TODO: refactor all copypastes of this function usage in the project
  const createWalletsIfNeeded = useCallback(
    async (accounts?: string[]) => {
      const accountAddress = accounts?.[0] ?? connector.accounts[0]
      if (!viewer?.wallets || !accountAddress) {
        return undefined
      }

      const walletsByCoin = keyBy(viewer.wallets, (wallet) => wallet.coin)
      const newWallets: any[] = []

      if (!walletsByCoin[COIN.usdt]) {
        newWallets.push({ coin: COIN.usdt, address: accountAddress })
      }
      if (!walletsByCoin[COIN.cake]) {
        newWallets.push({ coin: COIN.cake, address: accountAddress })
      }

      const result = await addWallets({ variables: { wallets: newWallets } })
      return result?.data?.addWallets
    },
    [addWallets, connector, viewer],
  )
  // --

  const estimateGas = useCallback(async (params): Promise<ITxData> => {
    const transactionCount = await web3.eth.getTransactionCount(params.from)
    const transactionParams = {
      ...params,
      nonce: transactionCount,
    }

    const gasLimit = (await web3.eth.estimateGas(transactionParams)) * 2
    return {
      ...params,
      nonce: transactionCount,
      gasLimit,
    }
  }, [])

  const approve = useCallback(
    async (amount: string) => {
      const transactionParams = await estimateGas({
        from: address,
        to: USDT.options.address,
        data: USDT.methods
          .approve(PancakeRouter.options.address, web3.utils.toWei(amount))
          .encodeABI(),
      })

      return connector.sendTransaction(transactionParams)
    },
    [address, connector, estimateGas],
  )

  const swap = useCallback(
    async (amount: string) => {
      const amountNumber = Number(amount)
      if (!amountNumber) return undefined

      const info = await TokensService.getTokenInfo(Coin.CAKE)
      const minAmountNumber = (amountNumber / Number(info?.price ?? 0)) * 0.99

      const transactionsParams = await estimateGas({
        from: address,
        to: PancakeRouter.options.address,
        data: PancakeRouter.methods
          .swapExactTokensForTokens(
            web3.utils.toWei(amount),
            web3.utils.toWei(`${minAmountNumber}`),
            [USDT.options.address, CAKE.options.address],
            address,
            Math.round(DateTime.utc().plus({ minute: 15 }).toSeconds()),
          )
          .encodeABI(),
      })

      return connector.sendTransaction(transactionsParams)
    },
    [address, connector, estimateGas],
  )

  const collectFee = useCallback(
    async (amount: string) => {
      const amountNumber = Number(amount)
      if (!amountNumber) return undefined

      const transactionParams = await estimateGas({
        from: address,
        to: CAKE.options.address,
        data: CAKE.methods
          .transfer(
            ServicesConfig.walletConnect.defiFeeWalletAddress,
            web3.utils.toWei(`${amountNumber * 0.01}`),
          )
          .encodeABI(),
      })

      return connector.sendTransaction(transactionParams)
    },
    [address, connector, estimateGas],
  )

  const approveStake = useCallback(async () => {
    const transactionParams = await estimateGas({
      from: address,
      to: CAKE.options.address,
      data: CAKE.methods
        .approve(CakeVault.options.address, web3.utils.toBN(2).pow(web3.utils.toBN(192)))
        .encodeABI(),
    })

    return connector.sendTransaction(transactionParams)
  }, [address, connector, estimateGas])

  const stake = useCallback(
    async (amount: string) => {
      const transactionParams = await estimateGas({
        from: address,
        to: CakeVault.options.address,
        data: CakeVault.methods.deposit(web3.utils.toWei(amount)).encodeABI(),
      })

      return connector.sendTransaction(transactionParams)
    },
    [address, connector, estimateGas],
  )

  const withdraw = useCallback(
    async (amount: string) => {
      const info = await getCAKEInfo(address)
      const withdrawShares = web3.utils
        .toBN(web3.utils.toWei(amount))
        .mul(info.totalShares)
        .div(info.balanceOf)
        .toString()

      const transactionParams = await estimateGas({
        from: address,
        to: CakeVault.options.address,
        data: CakeVault.methods.withdraw(withdrawShares).encodeABI(),
      })

      return connector.sendTransaction(transactionParams)
    },
    [address, connector, estimateGas],
  )

  return {
    connector,
    connect,
    disconnect,
    createWalletsIfNeeded,
    approve,
    swap,
    collectFee,
    approveStake,
    stake,
    withdraw,
  }
}

export { useWalletConnect }
