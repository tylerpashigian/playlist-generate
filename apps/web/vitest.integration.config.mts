import { defineConfig } from 'vitest/config'
import { testEnv } from './tests/env'

export default defineConfig({
  resolve: { tsconfigPaths: true },
  test: {
    include: ['src/**/*.integration.test.ts'],
    environment: 'node',
    env: testEnv,
    fileParallelism: false,
    globalSetup: './tests/integration/postgres.ts',
    setupFiles: ['./tests/integration/setup.ts'],
  },
})
