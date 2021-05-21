import find from 'lodash/find'

function getNickname(user?: Api.User | Api.ChatUser | Api.Viewer): string | undefined {
  return user?.contact?.nickname || user?.profile?.nickname || user?.login
}

function getWalletAddress(user?: Api.User, coin?: App.Coin): string | undefined {
  return find(user?.wallets, (wallet) => wallet.coin === coin)?.address
}

export default {
  getNickname,
  getWalletAddress,
}
