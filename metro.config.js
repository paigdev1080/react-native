module.exports = {
  transformer: {
    babelTransformerPath: require.resolve('@bam.tech/react-native-graphql-transformer'),
    getTransformOptions: async () => ({
      transform: {
        experimentalImportSupport: false,
        inlineRequires: true,
      },
    }),
  },
  resolver: {
    sourceExts: ['js', 'json', 'ts', 'tsx', 'graphql'],
  },
}
