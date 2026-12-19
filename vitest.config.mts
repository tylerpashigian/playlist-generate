import { fileURLToPath } from 'node:url'
import { configDefaults, defineConfig } from 'vitest/config'
import { testEnv } from './apps/web/tests/env'

const fromRoot = (path: string) => fileURLToPath(new URL(path, import.meta.url))

export default defineConfig({
  resolve: { alias: { '@': fromRoot('./apps/web/src') } },
  test: {
    projects: [
      {
        extends: true,
        test: {
          name: 'unit',
          environment: 'node',
          env: testEnv,
          include: ['**/src/**/*.test.ts'],
          exclude: [...configDefaults.exclude, '**/*.integration.test.ts'],
        },
      },
      {
        extends: true,
        test: {
          name: 'component',
          environment: 'jsdom',
          env: testEnv,
          include: ['**/src/**/*.test.tsx'],
          setupFiles: [fromRoot('./tests/setup.ts')],
        },
      },
    ],
  },
})
