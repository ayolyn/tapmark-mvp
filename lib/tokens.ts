import { randomBytes, createHash } from 'node:crypto';

// Generate a high-entropy URL token. Only its SHA-256 hash should be stored in the database.
export function createTagToken() {
  const token = randomBytes(32).toString('base64url');
  const tokenHash = createHash('sha256').update(token).digest('hex');
  return { token, tokenHash };
}
