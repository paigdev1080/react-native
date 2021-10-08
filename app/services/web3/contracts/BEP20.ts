import axios from 'axios'

import web3 from 'services/web3'

import BEP20Abi from './ABI/BEP20.json'

function createBEP20Contract(address: string) {
  return new web3.eth.Contract(BEP20Abi as any, address)
}

const USDT = createBEP20Contract('0x55d398326f99059fF775485246999027B3197955')
const CAKE = createBEP20Contract('0x0E09FaBB73Bd3Ade0a17ECC321fD13a19e81cE82')

async function getCakePrice() {}

export { CAKE, USDT, getCakePrice }
