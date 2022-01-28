require('@startupcraft/dotenv-config') // eslint-disable-line import/no-extraneous-dependencies

const { generate } = require('@graphql-codegen/cli') // eslint-disable-line import/no-extraneous-dependencies, @typescript-eslint/no-var-requires
const { ESLint } = require('eslint') // eslint-disable-line import/no-extraneous-dependencies, @typescript-eslint/no-var-requires
const path = require('path') // eslint-disable-line import/no-extraneous-dependencies, @typescript-eslint/no-var-requires

const ESLintConfig = require('../.eslintrc') // eslint-disable-line @typescript-eslint/no-var-requires

// TODO: in progress
async function main() {
  const outputPath = path.resolve(__dirname, '../app/types/graphQL.d.ts')
  const preset = {
    plugins: ['typescript', 'schema-ast'],
    config: {
      noExport: true,
      typesPrefix: 'Schema',
      declarationKind: 'interface',
      maybeValue: 'T',
    },
  }

  await generate({
    overwrite: true,
    schema: [
      `https://${process.env.API_MAIN_URL}/graphql`,
      `https://${process.env.API_CHAT_URL}/graphql/`,
    ],
    generates: {
      [outputPath]: preset,
    },
  })

  // TODO: fix output file linting
  const eslint = new ESLint({
    baseConfig: ESLintConfig,
    overrideConfig: ESLintConfig,
    fix: true,
  })

  await eslint.lintFiles([outputPath])
  // --
}

main()
