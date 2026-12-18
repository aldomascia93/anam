import { BASE_PATH } from './routes';

/**
 * Public site URL, used by `metadataBase`, `sitemap.ts` and `robots.ts`.
 *
 * Set `NEXT_PUBLIC_SITE_URL` in production (for example `https://plinth.example.com`).
 * On Vercel the production domain is used automatically; locally it falls back to
 * `http://localhost:3000`.
 */
const vercelHost = process.env.VERCEL_PROJECT_PRODUCTION_URL;

export const SITE_URL = (
    process.env.NEXT_PUBLIC_SITE_URL ??
    (vercelHost ? `https://${vercelHost}` : 'http://localhost:3000')
).replace(/\/+$/, '');

/**
 * Absolute public URL for a route path.
 *
 * Adds `basePath`, so canonical, Open Graph and sitemap URLs stay correct when
 * the app is served from a sub-path. `siteUrl('/about-us/')` →
 * `https://example.com/plinth/about-us/` (or without `/plinth` at the root).
 */
export function siteUrl(path = '/'): string {
    const suffix = path.startsWith('/') ? path : `/${path}`;

    return `${SITE_URL}${BASE_PATH}${suffix}`;
}
