const { getDefaultConfig } = require('metro-config')

module.exports = (async () => {
  const {
    resolver: { assetExts },
  } = await getDefaultConfig()

  return {
    transformer: {
      babelTransformerPath: require.resolve('./scripts/metroTransformer'),
      getTransformOptions: async () => ({
        transform: {
          experimentalImportSupport: false,
          inlineRequires: true,
        },
      }),
    },
    resolver: {
      extraNodeModules: require('node-libs-browser'),
      assetExts: assetExts.filter((ext) => ext !== 'svg'),
      sourceExts: [
        'js',
        'json',
        'ts',
        'tsx',
        'graphql',
        'cjs', // NOTE: hotfix for Apollo Client 3.5.x
        'svg',
      ],
    },
  }
})()
