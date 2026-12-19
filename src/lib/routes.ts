/**
 * Single source of truth for internal links.
 *
 * Every route is a root-relative path without a trailing slash. `next/link` +
 * `trailingSlash: true` render `/about-us/`, and Next 16 typed routes expect the
 * un-suffixed form (`'/about-us'`). Never hard-code `*.html` links: the Next
 * version routes by directory.
 *
 * Base path is NOT included in these values — `next/link` prepends it
 * automatically. For raw URLs (assets, plain `<a>` pointing outside the app)
 * use `withBasePath()`.
 */

/** Deployment sub-path (empty = domain root). Mirrors `basePath` in next.config.mjs. */
export const BASE_PATH = process.env.NEXT_PUBLIC_BASE_PATH ?? '';

export const routes = {
    home: '/',

    aboutUs: '/chi-siamo',
    services: '/formazione',
    pricing: '/quote',
    team: '/compagnia',
    contact: '/contatti',

    news: '/eventi',

    shows: '/spettacoli',

    privacy: '/privacy',

    notFound: '/404',
} as const;

export type RouteName = keyof typeof routes;
export type RoutePath = (typeof routes)[RouteName];

/** Detail page of a show: `/spettacoli/<slug>`. */
export function showPath(slug: string): `/spettacoli/${string}` {
    return `/spettacoli/${slug}`;
}

/** Detail page of an event: `/eventi/<slug>`. */
export function newsPath(slug: string): `/eventi/${string}` {
    return `/eventi/${slug}`;
}

/** Adds the deployment sub-path to a URL that Next does not rewrite (e.g. `/assets/...`). */
export function withBasePath(path: string): string {
    if (!BASE_PATH) return path;

    const suffix = path.startsWith('/') ? path : `/${path}`;

    return `${BASE_PATH}${suffix}`;
}
