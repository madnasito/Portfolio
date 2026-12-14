import { existsSync } from 'node:fs';
import { join } from 'node:path';
import { pathToFileURL } from 'node:url';

let cachedHandler;

/**
 * Restores the original client URL forwarded via Vercel's `__ssr_path` rewrite query param.
 */
export function restoreOriginalUrl(rawUrl = '/') {
  const parsed = new URL(rawUrl, 'http://localhost');
  const ssrPath = parsed.searchParams.get('__ssr_path');
  if (ssrPath === null) {
    return rawUrl;
  }

  parsed.searchParams.delete('__ssr_path');
  const normalizedPath = `/${ssrPath.replace(/^\/+/, '')}`;
  const remainingQuery = parsed.searchParams.toString();
  return remainingQuery ? `${normalizedPath}?${remainingQuery}` : normalizedPath;
}

async function loadReqHandler() {
  if (cachedHandler) {
    return cachedHandler;
  }

  const cwdEntry = join(process.cwd(), 'dist/portfolio/server/server.mjs');
  const entryUrl = existsSync(cwdEntry)
    ? pathToFileURL(cwdEntry).href
    : new URL('../dist/portfolio/server/server.mjs', import.meta.url).href;

  const serverModule = await import(entryUrl);
  cachedHandler = serverModule.reqHandler;
  return cachedHandler;
}

export default async function handler(req, res) {
  const rawUrl = req.originalUrl || req.url || '/';
  const restoredUrl = restoreOriginalUrl(rawUrl);
  req.url = restoredUrl;
  if ('originalUrl' in req) {
    req.originalUrl = restoredUrl;
  }

  const reqHandler = await loadReqHandler();
  return reqHandler(req, res);
}
