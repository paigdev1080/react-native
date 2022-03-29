import find from 'lodash/find'

function getNickname(user?: Api.User | Api.ChatUser | Api.Viewer | null): string | undefined {
  return user?.contact?.nickname || user?.profile?.nickname || user?.login
}

function getWallet(user?: Api.User | Api.Viewer, coin?: App.Coin): Api.Wallet | undefined {
  return find(user?.wallets, (wallet) => wallet.coin === coin)
}

export default {
  getNickname,
  getWallet,
}
