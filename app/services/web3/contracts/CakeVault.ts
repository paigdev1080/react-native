import { DateTime } from 'luxon'

import web3 from 'services/web3'

import CakeVaultAbi from './ABI/CakeVault.json'

const CakeVault = new web3.eth.Contract(
  CakeVaultAbi as any,
  '0xa80240Eb5d7E05d3F250cF000eEc0891d00b51CC',
)

async function getCAKETotalPoolStakedAmount() {
  const result = await CakeVault.methods.balanceOf().call()
  return web3.utils.fromWei(result)
}

async function getCAKEInfo(address: string) {
  const userInfo = await CakeVault.methods.userInfo(address).call()
  const performanceFee = await CakeVault.methods.performanceFee().call()
  const withdrawFee = await CakeVault.methods.withdrawFee().call()
  const withdrawFeePeriod = await CakeVault.methods.withdrawFeePeriod().call()
  const balanceOfResult = await CakeVault.methods.balanceOf().call()
  const totalSharesResult = await CakeVault.methods.totalShares().call()

  const shares = web3.utils.toBN(userInfo.shares)
  const balanceOf = web3.utils.toBN(balanceOfResult)
  const totalShares = web3.utils.toBN(totalSharesResult)
  const cakeAtLastUserAction = web3.utils.toBN(userInfo.cakeAtLastUserAction)
  const currentBalance = shares.mul(balanceOf).div(totalShares)

  // TODO: unify response types
  return {
    totalPoolStakedAmount: web3.utils.fromWei(balanceOfResult),
    performanceFee: Number(performanceFee) / 100,
    withdrawFee: Number(withdrawFee) / 100,
    withdrawUnlockAt: DateTime.fromSeconds(Number(userInfo.lastDepositedTime)).plus({
      second: Number(withdrawFeePeriod),
    }),
    currentBalance: web3.utils.fromWei(currentBalance),
    profit: web3.utils.fromWei(currentBalance.sub(cakeAtLastUserAction)),
    // --
    shares,
    totalShares,
    balanceOf,
  }
}

export default CakeVault
export { getCAKEInfo, getCAKETotalPoolStakedAmount }
