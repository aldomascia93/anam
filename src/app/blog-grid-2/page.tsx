import type { Metadata } from 'next';

import { ImageCardBlog, PageHero } from '@/components/blocks';
import { PageLayout } from '@/components/layouts/PageLayout';
import { blogPages } from '@/data/blogPages';
import { blogPosts1 } from '@/data/blogPosts';
import { general } from '@/data/general';
import { routes } from '@/lib/routes';
import { siteUrl } from '@/lib/site';

export const metadata: Metadata = {
    title: { absolute: general.name },
    description: blogPages.grid2.subtitle,
    alternates: { canonical: siteUrl(`${routes.blogGrid2}/`) },
    openGraph: {
        title: general.name,
        description: blogPages.grid2.subtitle,
        url: siteUrl(routes.blogGrid2),
    },
};

/** Port of `plinth-html/src/pages/blog-grid-2.astro`. */
export default function BlogGrid2Page() {
    return (
        <PageLayout headerProps={{ hasThemeSwitcher: true }} showCta>
            <PageHero data={blogPages.grid2}>
                <div className="container">
                    <div className="grid-main gap-1 blog-grid-1 pt-section-inner-lg">
                        {blogPosts1.map((post, index) => (
                            <div
                                key={post.title}
                                className="blogGrid__item"
                                data-anim={`slide-up delay-${index + 1}`}
                            >
                                <ImageCardBlog
                                    variant="xs"
                                    className="blogGrid__inner"
                                    data={post}
                                    titleTag="h2"
                                />
                            </div>
                        ))}
                    </div>
                </div>
            </PageHero>
        </PageLayout>
    );
}
