import { useCallback } from 'react'
import { useWalletConnect as useDAppWalletConnect } from '@walletconnect/react-native-dapp'
import { DateTime } from 'luxon'

import { Coin } from 'constants/enums'
import { DEMO_FEE_WALLET_ADDRESS, DEMO_WALLET_ADDRESS } from 'constants/values'

import TokensService from 'services/tokens'
import web3 from 'services/web3'
import { CAKE, CakeVault, PancakeRouter, USDT } from 'services/web3/contracts'

function useWalletConnect() {
  const connector = useDAppWalletConnect()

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

  return { connector, approve, swap, collectFee, stake }
}

export { useWalletConnect }
