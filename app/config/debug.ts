export default {
  logBox: __DEV__,
  logBoxIgnoreLogs: [
    'Please install Redux devtools extension',
    'Overriding previous layout animation', // KeyboardSpacer
    'The updateQuery callback for fetchMore is deprecated', // updateQuery for fetchMore
    'Expected style', // styled-system unitless warning
  ],
}
