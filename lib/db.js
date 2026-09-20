import { Pool } from 'pg';

let pool;

export function getPool() {
  if (!pool) {
    const raw = process.env.DATABASE_URL;
    if (!raw) {
      throw new Error('DATABASE_URL ortam değişkeni tanımlı değil.');
    }
    // node-postgres doesn't understand the `channel_binding` param some
    // providers (e.g. Neon) add to their connection strings; strip it so
    // it doesn't confuse the connection-string parser.
    const url = new URL(raw);
    url.searchParams.delete('channel_binding');
    const connectionString = url.toString();
    const isLocal = /^(localhost|127\.0\.0\.1)$/.test(url.hostname);
    pool = new Pool({
      connectionString,
      ssl: isLocal ? undefined : { rejectUnauthorized: false },
    });
  }
  return pool;
}

export function query(text, params) {
  return getPool().query(text, params);
}
