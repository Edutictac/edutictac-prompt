import js from '@eslint/js'
import tseslint from 'typescript-eslint'

export default tseslint.config(
  {
    ignores: ['dist/**', 'node_modules/**', 'coverage/**', 'public/**', '*.tsbuildinfo'],
  },
  js.configs.recommended,
  ...tseslint.configs.recommended,
  {
    files: ['**/*.{ts,tsx}'],
    rules: {
      // TypeScript ya comprueba los identificadores; no-undef da falsos positivos
      // con los tipos y con el JSX.
      'no-undef': 'off',
      '@typescript-eslint/no-unused-vars': [
        'error',
        { argsIgnorePattern: '^_', varsIgnorePattern: '^_', caughtErrors: 'none' },
      ],
    },
  },
  {
    // Las peticiones con datos de una cuenta pasan por las que comprueban antes
    // la sesión. Aquí solo figuran las que no necesitan esa comprobación.
    files: ['src/**/*.{ts,tsx}'],
    ignores: ['src/**/*.test.{ts,tsx}', 'src/accountApi.ts', 'src/skills/accountClient.ts', 'src/skills/client.ts'],
    rules: {
      '@typescript-eslint/no-restricted-imports': [
        'error',
        {
          patterns: [
            {
              regex: '^\\.{1,2}/(.*/)?api(?:\\.[jt]s)?$',
              allowImportNames: [
                'accountChangedEvent',
                'authMe',
                'isStudentAccount',
                'login',
                'logout',
                'lookupCentre',
              ],
              allowTypeImports: true,
              message: 'Usa accountApi.ts, que comprueba la cuenta antes de enviar.',
            },
            {
              regex: '^\\.{1,2}/(.*/)?client(?:\\.[jt]s)?$',
              allowImportNames: ['getCapabilities'],
              allowTypeImports: true,
              message: 'Usa skills/accountClient.ts, que comprueba la cuenta antes de enviar.',
            },
          ],
        },
      ],
    },
  },
  {
    files: ['eslint.config.js', 'scripts/**/*.{js,mjs,cjs}'],
    languageOptions: {
      globals: { console: 'readonly', process: 'readonly', URL: 'readonly', fetch: 'readonly' },
    },
  },
)
