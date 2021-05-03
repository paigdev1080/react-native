import axios from 'axios'
import useSWR from 'swr'

import { COIN } from 'constants/wallet'

const fetcher = (url) => axios.get(url).then((response) => response.data)

function requestURL(wallet?: Api.Wallet): string | null {
  if (!wallet) return null

  switch (wallet.coin) {
    case COIN.bitcoin:
      return `https://api.blockcypher.com/v1/btc/main/addrs/${wallet.address}`
    case COIN.ethereum:
      return `https://api.blockcypher.com/v1/eth/main/addrs/${wallet.address}`
    case COIN.tron:
      return `https://api.trongrid.io/v1/accounts/${wallet.address}`
    default:
      return null
  }
}

async function getBalance() {
  // const tronResponse = await axios.get(
  //   'https://api.trongrid.io/v1/accounts/TQ5wUn9teSUZuLUYV3TFdCAPDQE93m4jpF',
  // )
  // console.log('tron balance', tronResponse.data.data[0].balance / 10 ** 6)
  //
  // const btcResponse = await axios.get(
  //   'https://api.blockcypher.com/v1/btc/main/addrs/14Dk62YdWrXgDqu4Rj9poKUZ1raXuWaWip',
  // )
  // console.log('btc balance', btcResponse.data.final_balance / 10 ** 8)
  //
  // const ethResponse = await axios.get(
  //   'https://api.blockcypher.com/v1/eth/main/addrs/0x83fE2a2fD8b9F0Fe25194EB894151Ad590B62089',
  // )
  // console.log('eth balance', ethResponse.data.final_balance / 10 ** 18)
}

function useWalletBalance(wallet?: Api.Wallet) {
  const { data, error } = useSWR(requestURL(wallet), fetcher)

  console.log('data', data)

  return {}
}

export { useWalletBalance }
