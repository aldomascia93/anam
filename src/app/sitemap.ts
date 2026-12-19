import type { MetadataRoute } from 'next';

import { news } from '@/data/news';
import { shows } from '@/data/shows';
import { routes } from '@/lib/routes';
import { siteUrl } from '@/lib/site';

// Generated as a static file by `output: 'export'`.
export const dynamic = 'force-static';

/**
 * Only routes that actually exist are listed. Extend this list together with
 * every page pass (P5–P8) instead of advertising 404s.
 */
const pages = [
    routes.home,
    routes.aboutUs,
    routes.services,
    routes.pricing,
    routes.team,
    routes.contact,
    routes.news,
    routes.shows,
    routes.privacy,
] as string[];

const detailPages = [...shows.map((show) => show.url), ...news.map((post) => post.url)];

const withTrailingSlash = (path: string) => (path === '/' ? '/' : `${path}/`);

export default function sitemap(): MetadataRoute.Sitemap {
    return [...pages, ...detailPages].map((path) => ({
        url: siteUrl(withTrailingSlash(path)),
        changeFrequency: 'monthly',
        priority: path === routes.home ? 1 : 0.8,
    }));
}
