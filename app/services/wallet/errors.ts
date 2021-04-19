export enum WalletError {
  None = 'none',
  NotInstalled = 'app_not_installed',

  Unknown = 'unknown',
  RejectedByUser = 'rejected_by_user',
  InvalidResponse = 'invalid_response',
  CoinNotSupported = 'coin_not_supported',
  SignError = 'sign_error',
}

export function toString(error: WalletError | string): string {
  switch (error) {
    case WalletError.Unknown:
      return 'Unknown Error'
    case WalletError.None:
      return 'No Error'
    case WalletError.RejectedByUser:
      return 'User cancelled'
    case WalletError.InvalidResponse:
      return 'Trust SDK response invalid'
    case WalletError.CoinNotSupported:
      return 'Coin is not supported'
    case WalletError.NotInstalled:
      return 'Trust Wallet is not installed'
    default:
      return ''
  }
}
