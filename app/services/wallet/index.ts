import { CoinType } from '@trustwallet/wallet-core'
import { Linking } from 'react-native'

import Utils from 'utils'

import { AccountsRequest, getURL, parseURL, Request, WalletCommand } from './commands'
import { toString as errorToString, WalletError } from './errors'

class Wallet {
  scheme = {
    app: 'sapps',
    wallet: 'trust',
  }

  resolvers: { [key: string]: (value: string) => void } = {}

  rejectors: { [key: string]: (value: Record<string, any>) => void } = {}

  constructor() {
    this.start()
  }

  public CoinType = CoinType

  public start() {
    Linking.addEventListener('url', this.handleOpenURL)
  }

  public cleanup() {
    Linking.removeEventListener('url', this.handleOpenURL)
  }

  public installed(): Promise<boolean> {
    const testUrl = this.walletUrl(WalletCommand.RequestAccounts)
    return Linking.canOpenURL(testUrl)
  }

  public async requestAccounts(coins: CoinType[]): Promise<string[] | null> {
    const request = new AccountsRequest(coins, this.uniqueId('acc_'), this.scheme.app)

    try {
      return (await this.sendRequest(request)).split(',')
    } catch (e) {
      return null
    }
  }

  private walletUrl = (path?: string): string => `${this.scheme.wallet}://${path || ''}`

  private uniqueId = (prefix?: string): string => (prefix || '') + Utils.String.uuidv4()

  private handleOpenURL = (event: { url: string }) => {
    const response = parseURL(event.url)
    const resolver = this.resolvers[response.id]
    const rejector = this.rejectors[response.id]

    if (!resolver || !rejector) {
      return
    }

    if (response.error !== WalletError.None) {
      rejector({
        error: response.error,
        message: errorToString(response.error),
      })
    } else {
      resolver(response.result)
    }

    delete this.resolvers[response.id]
    delete this.rejectors[response.id]
  }

  private sendRequest(request: Request): Promise<string> {
    return this.installed().then(
      (result) =>
        new Promise<string>((resolve, reject) => {
          if (result) {
            this.resolvers[request.id] = resolve
            this.rejectors[request.id] = reject
            const url = getURL(request, this.walletUrl())
            Linking.openURL(url)
          } else {
            // eslint-disable-next-line prefer-promise-reject-errors
            reject({
              error: WalletError.NotInstalled,
              message: errorToString(WalletError.NotInstalled),
            })
          }
        }),
    )
  }
}

export default new Wallet()

// import { CoinType } from '@trustwallet/wallet-core'

// class Wallet {
//   callbackScheme = 'sapps'

//   walletScheme = 'trust'

//   resolvers: Record<string, (value: string) => void> = {}

//   rejectors: Record<string, (value: Record<string, any>) => void> = {}

//   public init() {
//     Linking.addEventListener('url', this.handleOpenURL)
//   }

//   public destroy() {
//     Linking.removeEventListener('url', this.handleOpenURL)
//     this.resolvers = {}
//   }

//   sendRequest(request: Request): Promise<string> {
//     return this.installed().then(
//       (result) =>
//         new Promise<string>((resolve, reject) => {
//           if (result) {
//             if (request.callbackScheme.length <= 0) {
//               // set default callback scheme
//               request.callbackScheme = this.callbackScheme
//             }
//             // tracking resolve/reject by payload id
//             this.resolvers[request.id] = resolve
//             this.rejectors[request.id] = reject
//             const url = TrustCommand.getURL(request)
//             Linking.openURL(url)
//           } else {
//             reject({
//               error: TrustError.notInstalled,
//               message: TrustError.toString(TrustError.notInstalled),
//             })
//           }
//         }),
//     )
//   }

//   handleOpenURL = (event: { url: string }) => {
//     console.log(event)
//   }
// }

// export default Wallet

// // import { Linking, Platform } from "react-native";
// // import { Buffer } from "buffer";
// // import {
// //   TrustCommand,
// //   Request,
// //   AccountsRequest,
// //   MessageRequest,
// //   TransactionRequest,
// //   AndroidTransactionRequest,
// //   DAppMetadata,
// // } from "./lib/commands";
// // import { TrustError } from "./lib/errors";
// // import { TW, CoinType } from "@trustwallet/wallet-core";
// // import { BigNumber } from 'ethers';

// // class TrustWallet {
// //   callbackScheme: string;
// //   callbackId = new Date().getTime();
// //   app = {
// //     name: "Trust",
// //     scheme: "trust://",
// //     AppStoreURL:
// //       "https://itunes.apple.com/us/app/trust-ethereum-wallet/id1288339409",
// //     GooglePlayURL:
// //       "https://play.google.com/store/apps/details?id=com.wallet.crypto.trustapp",
// //   };
// //   resolvers: { [key: string]: (value: string) => void } = {};
// //   rejectors: { [key: string]: (value: Object) => void } = {};

// //   /**
// //    * sign a transaction
// //    * @param request message request
// //    * @returns {Promise<string>} signed transaction hash
// //    */
// //   public signMessage(message: string, coin: CoinType): Promise<string> {
// //     const request = new MessageRequest(
// //       coin,
// //       message,
// //       this.genId("msg_"),
// //       this.callbackScheme
// //     );
// //     return this.sendRequest(request);
// //   }

// //   /**
// //    * sign a transaction
// //    * @param request transaction request
// //    * @returns {Promise<string>} signed transaction hash
// //    */
// //   public signTransaction(
// //     input: Object,
// //     coin: CoinType,
// //     send: boolean = false,
// //     meta?: DAppMetadata
// //   ): Promise<string> {
// //     if (Platform.OS === "android") {
// //       return this.signAndroidTransaction(input, coin, send);
// //     } else {
// //       return this.signIOSTransaction(input, coin, send, meta);
// //     }
// //   }

// //   private signIOSTransaction(
// //     input: Object,
// //     coin: CoinType,
// //     send: boolean = false,
// //     meta?: DAppMetadata
// //   ): Promise<string> {
// //     let data = new Uint8Array(0);
// //     switch (coin) {
// //       case CoinType.ethereum:
// //         let proto = TW.Ethereum.Proto.SigningInput.create(input);
// //         data = TW.Ethereum.Proto.SigningInput.encode(proto).finish();
// //         break;
// //       default:
// //         throw new Error("not implemented yet");
// //     }
// //     const request = new TransactionRequest(
// //       coin,
// //       Buffer.from(data).toString("base64"),
// //       this.genId("tx_"),
// //       send,
// //       meta,
// //       this.callbackScheme
// //     );
// //     return this.sendRequest(request);
// //   }

// //   private signAndroidTransaction(
// //     input: Object,
// //     coin: CoinType,
// //     send: boolean
// //   ): Promise<string> {
// //     let proto = TW.Ethereum.Proto.SigningInput.create(input);
// //     switch (coin) {
// //       case CoinType.ethereum:
// //         const request = new AndroidTransactionRequest(
// //           coin.toString(),
// //           proto.toAddress,
// //           this.deserializeBigInt(proto.amount) || "0",
// //           this.callbackScheme,
// //           send,
// //           this.genId("tx_"),
// //           this.deserializeBigInt(proto.nonce),
// //           this.deserializeBigInt(proto.gasPrice),
// //           this.deserializeBigInt(proto.gasLimit),
// //           '0x' + Buffer.from(proto.payload).toString("hex")
// //         );
// //         return this.sendRequest(request);
// //       default:
// //         throw new Error("not implemented yet");
// //     }
// //   }

// //   private deserializeBigInt(value?: Uint8Array): string | undefined {
// //     if (!value || value.length === 0) {
// //       return undefined;
// //     }
// //     return BigNumber.from(value).toString();
// //   }

// //   private genId(prefix?: string): string {
// //     this.callbackId++;
// //     return (prefix || "") + this.callbackId;
// //   }

// //   private handleOpenURL(event: { url: string }) {
// //     const response = TrustCommand.parseURL(event.url);
// //     const resolver = this.resolvers[response.id];
// //     const rejector = this.rejectors[response.id];
// //     if (!resolver || !rejector) {
// //       return;
// //     }
// //     if (response.error !== TrustError.none) {
// //       rejector({
// //         error: response.error,
// //         message: TrustError.toString(response.error),
// //       });
// //     } else {
// //       resolver(response.result);
// //     }
// //     delete this.resolvers[response.id];
// //     delete this.rejectors[response.id];
// //   }
// // }

// // export default TrustWallet;
// // export {
// //   TrustCommand,
// //   AccountsRequest,
// //   MessageRequest,
// //   TransactionRequest,
// //   AndroidTransactionRequest,
// //   CoinType,
// //   TrustError,
// //   DAppMetadata,
// // };
