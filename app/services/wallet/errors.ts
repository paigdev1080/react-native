export enum WalletError {
  none = 'none',
  notInstalled = 'app_not_installed',

  unknown = 'unknown',
  rejectedByUser = 'rejected_by_user',
  invalidResponse = 'invalid_response',
  coinNotSupported = 'coin_not_supported',
  signError = 'sign_error',
}

export function toString(error: WalletError | string): string {
  switch (error) {
    case WalletError.unknown:
      return 'Unknown Error'
    case WalletError.none:
      return 'No Error'
    case WalletError.rejectedByUser:
      return 'User cancelled'
    case WalletError.invalidResponse:
      return 'Trust SDK response invalid'
    case WalletError.coinNotSupported:
      return 'Coin is not supported'
    case WalletError.notInstalled:
      return 'Trust Wallet is not installed'
    default:
      return ''
  }
}
