import { DEMO_WALLET_ADDRESS } from 'constants/values'

import web3 from 'services/web3'

import BEP20Abi from './ABI/BEP20.json'

function createBEP20Contract(address: string) {
  return new web3.eth.Contract(BEP20Abi as any, address)
}

const CAKE = createBEP20Contract('0x0E09FaBB73Bd3Ade0a17ECC321fD13a19e81cE82')

async function getCAKEBalance() {
  const result = await CAKE.methods.balanceOf(DEMO_WALLET_ADDRESS).call()
  return web3.utils.fromWei(result)
}

const USDT = createBEP20Contract('0x55d398326f99059fF775485246999027B3197955')

async function getUSDTBalance() {
  const result = await USDT.methods.balanceOf(DEMO_WALLET_ADDRESS).call()
  return web3.utils.fromWei(result)
}

export { CAKE, USDT, getCAKEBalance, getUSDTBalance }
