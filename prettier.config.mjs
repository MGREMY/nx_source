/**
 * @see https://prettier.io/docs/configuration
 * @type {import("prettier").Config}
 */
const config = {
  bracketSameLine: true,
  bracketSpacing: true,
  endOfLine: 'lf',
  printWidth: 100,
  proseWrap: 'always',
  singleAttributePerLine: true,
  singleQuote: true,
  tabWidth: 2,
  trailingComma: 'es5',
  importOrder: [
    '^~/(.*)$',
    '^[.]',
    '',
    '@mgremy.*',
    'ng-primitives.*',
    '',
    '(@ng-icon)',
    '(@ngx-translate)',
    '',
    '<THIRD_PARTY_MODULES>',
    '',
    '<BUILTIN_MODULES>',
  ],
  importOrderParserPlugins: ['typescript', 'decorators-legacy'],
  // Tailwind 4: the entry stylesheet lets the plugin know the theme (custom utilities, colors) to sort classes
  tailwindStylesheet: './apps/documentation/src/styles.css',
  plugins: [
    'prettier-plugin-packagejson',
    '@ianvs/prettier-plugin-sort-imports',
    'prettier-plugin-tailwindcss',
  ],
  overrides: [
    {
      files: '*.html',
      options: {
        parser: 'angular',
      },
    },
    {
      // Recipes: sort the classes in the strings given to cva, against the library theme (prefixed "mg")
      files: 'packages/styles/src/lib/**/*.ts',
      options: {
        tailwindStylesheet: './packages/styles/src/styles.css',
        tailwindFunctions: ['cva'],
      },
    },
  ],
};

export default config;
