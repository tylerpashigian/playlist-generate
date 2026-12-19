// Keep test imports independent of credentials and local dotenv files.
export const testEnv = {
  DATABASE_URL: 'postgresql://localhost:1/unused',
  BETTER_AUTH_URL: 'http://localhost:3000',
  BETTER_AUTH_SECRET: 'test-only-secret-for-vitest-local-use',
  APPLE_MUSIC_TEAM_ID: 'TESTTEAM01',
  APPLE_MUSIC_KEY_ID: 'TESTKEY001',
  APPLE_MUSIC_PRIVATE_KEY_BASE64: 'dGVzdA==',
  APPLE_MUSIC_TOKEN_ENCRYPTION_KEY: Buffer.alloc(32).toString('base64'),
  GOOGLE_CLIENT_ID: 'test',
  GOOGLE_CLIENT_SECRET: 'test',
  RESEND_API_KEY: 'test',
  SETLISTFM_API_KEY: 'test',
  SPOTIFY_CLIENT_ID: 'test',
  SPOTIFY_CLIENT_SECRET: 'test',
}
