import type { Metadata } from 'next';

import { BlogCard, PageHero } from '@/components/blocks';
import { PageLayout } from '@/components/layouts/PageLayout';
import { blogPages } from '@/data/blogPages';
import { blogPosts4 } from '@/data/blogPosts';
import { general } from '@/data/general';
import { routes } from '@/lib/routes';
import { siteUrl } from '@/lib/site';

export const metadata: Metadata = {
    title: { absolute: general.name },
    description: blogPages.grid1.subtitle,
    alternates: { canonical: siteUrl(`${routes.blogGrid1}/`) },
    openGraph: {
        title: general.name,
        description: blogPages.grid1.subtitle,
        url: siteUrl(routes.blogGrid1),
    },
};

/** Port of `plinth-html/src/pages/blog-grid-1.astro`. */
export default function BlogGrid1Page() {
    return (
        <PageLayout headerProps={{ hasThemeSwitcher: true }} showCta>
            <PageHero data={blogPages.grid1}>
                <div className="container">
                    <div className="grid-main gap-x-3 gap-y-10 pt-section-inner-lg">
                        {blogPosts4.map((post) => (
                            <div key={post.title} className="col-span-6 lg:col-span-3">
                                <BlogCard {...post} titleTag="h2" />
                            </div>
                        ))}
                    </div>
                </div>
            </PageHero>
        </PageLayout>
    );
}
