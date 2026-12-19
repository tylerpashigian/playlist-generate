import { afterAll, beforeEach, inject, vi } from 'vitest'

// Direct callers supply the session without initializing OAuth or email clients.
vi.mock('@/lib/auth', () => ({ auth: { api: {} } }))

const databaseUrl = inject('databaseUrl')
if (!databaseUrl) throw new Error('Missing Testcontainers database URL')
process.env.DATABASE_URL = databaseUrl
const { prisma } = await import('@/db')

beforeEach(async () => {
  // User deletion cascades to accounts, playlists, and their items.
  await prisma.user.deleteMany()
  await prisma.artist.deleteMany()
})

afterAll(async () => {
  await prisma.$disconnect()
})
