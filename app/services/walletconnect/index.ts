import { useCallback } from 'react'
import { useMutation } from '@apollo/client'
import { useWalletConnect as useDAppWalletConnect } from '@walletconnect/react-native-dapp'
import { DateTime } from 'luxon'

import keyBy from 'lodash/keyBy'

import addWalletsMutation from 'graphql/mutations/addWallets.graphql'
import meQuery from 'graphql/queries/me.graphql'
import walletsQuery from 'graphql/queries/wallets.graphql'

import { Coin } from 'constants/enums'
import { BSC_CHAIN_ID, DEMO_FEE_WALLET_ADDRESS, DEMO_WALLET_ADDRESS } from 'constants/values'
import { COIN } from 'constants/wallet'

import { useApp } from 'services/app'
import TokensService from 'services/tokens'
import web3 from 'services/web3'
import { CAKE, CakeVault, PancakeRouter, USDT } from 'services/web3/contracts'

function useWalletConnect() {
  const connector = useDAppWalletConnect()

  const [addWallets] = useMutation(addWalletsMutation, {
    refetchQueries: [{ query: meQuery }, { query: walletsQuery }],
  })

  const { viewer } = useApp()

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

  const estimateGas = useCallback(
    async (params) =>
      // NOTE: doubling it just to be sure. will change it later
      (await web3.eth.estimateGas({ ...params })) * 2,
    [],
  )

  const approve = useCallback(
    async (amount: string) => {
      const transactionParams = {
        from: DEMO_WALLET_ADDRESS,
        to: USDT.options.address,
        data: USDT.methods
          .approve(PancakeRouter.options.address, web3.utils.toWei(amount))
          .encodeABI(),
      }
      const gasLimit = await estimateGas(transactionParams)

      return connector.sendTransaction({ ...transactionParams, gasLimit })
    },
    [connector, estimateGas],
  )

  const swap = useCallback(
    async (amount: string) => {
      const amountNumber = Number(amount)
      if (!amountNumber) return undefined

      const info = await TokensService.getTokenInfo(Coin.CAKE)
      const minAmountNumber = (amountNumber / Number(info?.price ?? 0)) * 0.99

      const transactionsParams = {
        from: DEMO_WALLET_ADDRESS,
        to: PancakeRouter.options.address,
        data: PancakeRouter.methods
          .swapExactTokensForTokens(
            web3.utils.toWei(amount),
            web3.utils.toWei(`${minAmountNumber}`),
            [USDT.options.address, CAKE.options.address],
            DEMO_WALLET_ADDRESS,
            Math.round(DateTime.utc().plus({ minute: 15 }).toSeconds()),
          )
          .encodeABI(),
      }
      const gasLimit = await estimateGas(transactionsParams)

      return connector.sendTransaction({ ...transactionsParams, gasLimit })
    },
    [connector, estimateGas],
  )

  const collectFee = useCallback(
    async (amount: string) => {
      const amountNumber = Number(amount)
      if (!amountNumber) return undefined

      console.log('collect fee', {
        from: DEMO_WALLET_ADDRESS,
        to: CAKE.options.address,
        data: CAKE.methods
          .transfer(DEMO_FEE_WALLET_ADDRESS, web3.utils.toWei(`${amountNumber * 0.01}`))
          .encodeABI(),
      })

      const transactionParams = {
        from: DEMO_WALLET_ADDRESS,
        to: CAKE.options.address,
        data: CAKE.methods
          .transfer(DEMO_FEE_WALLET_ADDRESS, web3.utils.toWei(`${amountNumber * 0.01}`))
          .encodeABI(),
      }
      const gasLimit = await estimateGas(transactionParams)

      return connector.sendTransaction({ ...transactionParams, gasLimit })
    },
    [connector, estimateGas],
  )

  const stake = useCallback(
    async (amount: string) => {
      const transactionParams = {
        from: DEMO_WALLET_ADDRESS,
        to: CakeVault.options.address,
        data: CakeVault.methods.deposit(web3.utils.toWei(amount)).encodeABI(),
      }
      const gasLimit = await estimateGas(transactionParams)

      return connector.sendTransaction({ ...transactionParams, gasLimit })
    },
    [connector, estimateGas],
  )

  return { connector, connect, disconnect, createWalletsIfNeeded, approve, swap, collectFee, stake }
}

export { useWalletConnect }
