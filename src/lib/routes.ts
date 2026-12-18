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

    aboutUs: '/about-us',
    services: '/services',
    pricing: '/pricing',
    team: '/team',
    contact: '/contact',

    blogGrid1: '/blog-grid-1',
    blogSingle: '/blog-single',

    projectsGridList: '/projects-grid-list',
    projectsSingle1: '/projects-single-1',

    notFound: '/404',
} as const;

export type RouteName = keyof typeof routes;
export type RoutePath = (typeof routes)[RouteName];

/** Adds the deployment sub-path to a URL that Next does not rewrite (e.g. `/assets/...`). */
export function withBasePath(path: string): string {
    if (!BASE_PATH) return path;

    const suffix = path.startsWith('/') ? path : `/${path}`;

    return `${BASE_PATH}${suffix}`;
}
