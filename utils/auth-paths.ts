/**
 * Where the UI session's storageState is saved/read, one file per TEST_ENV, so staging and
 * production sessions never collide on disk.
 */
export function uiSessionFile(): string {
  const env = process.env.TEST_ENV ?? 'staging';
  return `auth/session.${env}.json`;
}
