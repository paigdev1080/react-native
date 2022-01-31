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
    extraNodeModules: require('node-libs-browser'),
    sourceExts: [
      'js',
      'json',
      'ts',
      'tsx',
      'graphql',
      'cjs', // NOTE: hotfix for Apollo Client 3.x.x
    ],
  },
}
