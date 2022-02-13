export default {
  logBox: __DEV__,
  logBoxIgnoreLogs: [
    'Please install Redux devtools extension',
    'Overriding previous layout animation', // KeyboardSpacer
    'The updateQuery callback for fetchMore is deprecated', // updateQuery for fetchMore
    'Expected style', // styled-system unitless warning
    'Picker has been extracted from react-native core and', // We're not gonna use it anyway
    'Require cycle: node_modules/react-native-crypto/index.js', // We can't just simply fix that library
  ],
}
