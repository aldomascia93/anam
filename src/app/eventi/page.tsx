import type { Metadata } from 'next';

import { BlogCard, PageHero } from '@/components/blocks';
import { PageLayout } from '@/components/layouts/PageLayout';
import { general } from '@/data/general';
import { news, newsImgClasses, newsPage } from '@/data/news';
import { routes } from '@/lib/routes';
import { ogDefaults } from '@/lib/seo';
import { siteUrl } from '@/lib/site';

export const metadata: Metadata = {
    title: 'Eventi',
    description: newsPage.subtitle,
    alternates: { canonical: siteUrl(`${routes.news}/`) },
    openGraph: {
        ...ogDefaults,
        title: `Eventi — ${general.name}`,
        description: newsPage.subtitle,
        url: siteUrl(routes.news),
    },
};

export default function NewsPage() {
    return (
        <PageLayout headerProps={{ hasThemeSwitcher: true }} showCta>
            <PageHero data={newsPage}>
                <div className="container">
                    <div className="grid-main gap-x-3 gap-y-10 pt-section-inner-lg">
                        {news.map((post, index) => (
                            <div key={post.slug} className="col-span-6 lg:col-span-3">
                                <BlogCard
                                    url={post.url}
                                    date={post.date}
                                    timeToRead={post.location}
                                    img={post.img}
                                    alt={post.alt}
                                    title={post.title}
                                    imgClass={newsImgClasses[index]}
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
