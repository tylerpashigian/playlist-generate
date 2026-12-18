//  @ts-check

import { tanstackConfig } from '@tanstack/eslint-config'

export default [
  ...tanstackConfig,
  {
    files: ['packages/ui/**/*.{ts,tsx}'],
    rules: {
      'no-restricted-imports': [
        'error',
        {
          patterns: [
            {
              group: [
                '@tanstack/react-start',
                '@tanstack/react-start/**',
                '@tanstack/react-router',
                'web',
                'web/**',
                '**/apps/**',
              ],
              message: 'Keep application and routing imports in apps/web.',
            },
          ],
        },
      ],
    },
  },
  {
    files: ['apps/web/**/*.{ts,tsx}'],
    rules: {
      'no-restricted-imports': [
        'error',
        {
          patterns: [
            {
              group: [
                '@base-ui/react',
                '@base-ui/react/**',
                '@encore/ui/internal/**',
                '**/packages/ui/**',
              ],
              message: 'Use the public @encore/ui exports.',
            },
          ],
        },
      ],
    },
  },
  {
    rules: {
      'import/no-cycle': 'off',
      'import/order': 'off',
      'sort-imports': 'off',
      '@typescript-eslint/array-type': 'off',
      '@typescript-eslint/require-await': 'off',
      'pnpm/json-enforce-catalog': 'off',
    },
  },
  {
    ignores: [
      'eslint.config.js',
      'prettier.config.js',
      '**/storybook-static/**',
      '**/dist/**',
      '**/.output/**',
      '**/src/generated/**',
      '**/src/routeTree.gen.ts',
      '.agents/**',
      '**/.turbo/**',
      '**/.vercel/**',
      '**/.nitro/**',
    ],
  },
]
