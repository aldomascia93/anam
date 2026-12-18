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

    home1: '/home-1',
    home2: '/home-2',
    home3: '/home-3',
    home4: '/home-4',
    home5: '/home-5',
    home6: '/home-6',
    home7: '/home-7',
    home8: '/home-8',

    aboutUs: '/about-us',
    services: '/services',
    pricing: '/pricing',
    team: '/team',
    contact: '/contact',

    blogList: '/blog-list',
    blogGrid1: '/blog-grid-1',
    blogGrid2: '/blog-grid-2',
    blogSingle: '/blog-single',

    projectsSequence: '/projects-sequence',
    projectsGridList: '/projects-grid-list',
    projectsGridListMarquee: '/projects-grid-list-marquee',
    projectsGridCols2: '/projects-grid-cols-2',
    projectsGridAsymmetric: '/projects-grid-asymmetric',
    projectsSingle1: '/projects-single-1',
    projectsSingle2: '/projects-single-2',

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
