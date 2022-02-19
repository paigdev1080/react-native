export default {
  logBox: __DEV__,
  logBoxIgnoreLogs: [
    'Overriding previous layout animation', // KeyboardSpacer
    "EventEmitter.removeListener('appStateDidChange'", // react-native 0.67 deprecated removeListener
    'The updateQuery callback for fetchMore is deprecated', // updateQuery for fetchMore
    'Expected style', // styled-system unitless warning
    'Picker has been extracted from react-native core and', // We're not gonna use it anyway
    'Require cycle: node_modules/react-native-crypto/index.js', // We can't just simply fix that library
  ],
}
