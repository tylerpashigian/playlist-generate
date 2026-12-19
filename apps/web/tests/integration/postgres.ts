import { createRequire } from 'node:module'
import { execFileSync } from 'node:child_process'
import { PostgreSqlContainer } from '@testcontainers/postgresql'
import type { TestProject } from 'vitest/node'

declare module 'vitest' {
  interface ProvidedContext {
    databaseUrl: string
  }
}

export default async function setup(project: TestProject) {
  const postgres = await new PostgreSqlContainer('postgres:16').start()
  try {
    const databaseUrl = postgres.getConnectionUri()
    execFileSync(
      process.execPath,
      [
        createRequire(import.meta.url).resolve('prisma/build/index.js'),
        'migrate',
        'deploy',
      ],
      {
        env: { ...process.env, DATABASE_URL: databaseUrl },
        stdio: 'inherit',
      },
    )
    project.provide('databaseUrl', databaseUrl)
  } catch (error) {
    await postgres.stop()
    throw error
  }
  return async () => {
    await postgres.stop()
  }
}
