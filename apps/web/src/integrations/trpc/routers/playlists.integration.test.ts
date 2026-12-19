import { describe, expect, it } from 'vitest'
import { prisma } from '@/db'
import { trpcRouter } from '../router'
import type { User } from '@/generated/prisma/client'

function caller(user?: User) {
  return trpcRouter.createCaller({
    request: new Request('http://localhost:3000/api/trpc'),
    responseHeaders: new Headers(),
    appleMusicConnectionKey: null,
    session: user
      ? {
          user,
          session: {
            id: 'session',
            token: 'test',
            userId: user.id,
            createdAt: new Date(),
            updatedAt: new Date(),
            expiresAt: new Date(Date.now() + 60000),
          },
        }
      : null,
  }).playlists
}

function createUser(id: string, emailVerified = true) {
  return prisma.user.create({
    data: { id, name: id, email: id + '@example.com', emailVerified },
  })
}

const playlist = {
  artist: {
    mbid: 'artist',
    name: 'Artist',
    sortName: null,
    disambiguation: null,
    setlistfmUrl: null,
  },
  name: 'Live',
  description: null,
  scoringVersion: 'v1',
  recentSetlistCount: 1,
  generatedAt: new Date(),
  items: [
    {
      position: 1,
      songTitle: 'Opening',
      normalizedSongTitle: 'opening',
      isCover: false,
      originalArtistName: null,
      originalArtistMbid: null,
      confidenceScore: 100,
      weightedScore: 1,
      appearanceCount: 1,
      totalSetlistsConsidered: 1,
      lastPlayedAt: null,
      evidence: { setlistfmIds: [], playedAt: [] },
    },
  ],
}

describe('playlist procedures', () => {
  it('rejects guests', async () => {
    await expect(caller().list()).rejects.toMatchObject({
      code: 'UNAUTHORIZED',
    })
  })

  it('requires verified email for password accounts', async () => {
    const user = await createUser('owner', false)
    await prisma.account.create({
      data: {
        id: 'password',
        userId: user.id,
        accountId: user.id,
        providerId: 'credential',
        password: 'test',
      },
    })
    await expect(caller(user).list()).rejects.toMatchObject({
      code: 'FORBIDDEN',
    })
  })

  it('rejects invalid playlists before writing', async () => {
    const owner = caller(await createUser('owner'))
    await expect(
      owner.save({ playlist: { ...playlist, name: '' } }),
    ).rejects.toMatchObject({ code: 'BAD_REQUEST' })
    expect(await prisma.playlist.count()).toBe(0)
  })

  it('persists tracks, limits reads to the owner and cascades deletion', async () => {
    const owner = caller(await createUser('owner'))
    const other = caller(await createUser('other'))
    const saved = await owner.save({ playlist })
    const input = { playlistId: saved.id }
    expect(await owner.list()).toMatchObject([{ id: saved.id, itemCount: 1 }])
    expect(await owner.get(input)).toMatchObject({
      items: [{ songTitle: 'Opening' }],
    })
    expect(await other.list()).toEqual([])
    await expect(other.get(input)).rejects.toMatchObject({ code: 'NOT_FOUND' })
    await owner.delete(input)
    expect(await prisma.playlist.count()).toBe(0)
    expect(await prisma.playlistItem.count()).toBe(0)
  })
})
