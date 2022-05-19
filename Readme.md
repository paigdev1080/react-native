### Prerequisites

- [Node.JS](https://nodejs.org/en/download/)
- [Yarn](https://yarnpkg.com/getting-started/install)
- Stable version of [Xcode](https://developer.apple.com/xcode/) or [Android Studio](https://developer.android.com/studio)
- [CocoaPods](https://cocoapods.org/) for iOS

### Installation

To install all required packages execute
```
yarn install
```

To install CocoaPods libraries for iOS run
```
yarn pod:install
```

### Environments

Get latest version of environment files from your teammates

Env files should be placed in the project's folder root:
- Production `.env.production`
- Staging `.env.staging`


### Running

Now you can run required application

- iOS Staging `yarn ios:run`
- Android Staging `yarn android:run`
- iOS Production `yarn ios:run:production`
- Android Venue `yarn android:run:production`


### Troubleshooting

If you feel like you've done everything correctly, but you're not getting desired result (for example some assets are not updated). It might be a good idea to reset cache

Execute `yarn start:reset` and after application is compiled, just interrupt(force quit) it. Now you can run application normally and hope your problem magically resolves itself.

If resetting cache doesn't help, or you think cache wasn't the issue in the first place — contact your colleagues. Most of them are eager to help you with anything.
