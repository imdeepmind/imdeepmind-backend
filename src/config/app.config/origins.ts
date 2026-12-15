const DEFAULT_ORIGINS = ['http://localhost:5173', 'http://localhost:3000'];

/**
 * Parses comma-separated frontend origins from `CORS_ORIGINS`, falling back
 * to local development origins when unset.
 */
export function getAllowedOrigins(): string[] {
  const raw = process.env.CORS_ORIGINS;
  if (!raw) {
    return DEFAULT_ORIGINS;
  }

  const parsed = raw
    .split(',')
    .map(origin => origin.trim())
    .filter(Boolean);

  return parsed.length > 0 ? parsed : DEFAULT_ORIGINS;
}
