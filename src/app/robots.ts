import type { MetadataRoute } from 'next';

import { SITE_URL, siteUrl } from '@/lib/site';

// Generated as a static file by `output: 'export'`.
export const dynamic = 'force-static';

export default function robots(): MetadataRoute.Robots {
    return {
        rules: {
            userAgent: '*',
            allow: '/',
        },
        sitemap: siteUrl('/sitemap.xml'),
        host: SITE_URL,
    };
}
