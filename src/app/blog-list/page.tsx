import type { Metadata } from 'next';
import type { Route } from 'next';
import Link from 'next/link';

import { ImagePreviewArea, PageHero } from '@/components/blocks';
import { PageLayout } from '@/components/layouts/PageLayout';
import { blogPages } from '@/data/blogPages';
import { blogPosts3 } from '@/data/blogPosts';
import { general } from '@/data/general';
import { routes } from '@/lib/routes';
import { siteUrl } from '@/lib/site';

export const metadata: Metadata = {
    title: { absolute: general.name },
    description: blogPages.list.subtitle,
    alternates: { canonical: siteUrl(`${routes.blogList}/`) },
    openGraph: {
        title: general.name,
        description: blogPages.list.subtitle,
        url: siteUrl(routes.blogList),
    },
};

/** Port of `plinth-html/src/pages/blog-list.astro`. */
export default function BlogListPage() {
    return (
        <PageLayout headerProps={{ hasThemeSwitcher: true }} showCta>
            <PageHero data={blogPages.list}>
                <div className="container">
                    <ImagePreviewArea className="*:last:border-0 *:first:pt-0 *:last:pb-0 pt-15 md:pt-20 xl:pt-40">
                        {blogPosts3.map((post, index) => (
                            <div
                                key={post.title}
                                className="relative grid-main py-8 sm:py-10 lg:py-15 border-b border-line-1"
                                data-image={post.img}
                            >
                                <Link
                                    href={post.url as Route}
                                    className="absolute inset-0"
                                    aria-label={post.title}
                                />

                                <div className="col-span-6 md:col-span-3 max-md:row-1">
                                    <div className="flex items-center gap-2">
                                        <div className="size-1 md:size-1.5 rounded-full bg-surface-1" />

                                        <div className="text-13 md:text-14 font-medium">
                                            Post {String(index + 1).padStart(2, '0')}.
                                        </div>
                                    </div>
                                </div>

                                <div className="col-span-full md:col-span-7">
                                    <div className="max-md:mt-6">
                                        <h2 className="max-w-[16ch] text-28 sm:text-32 xl:text-40 leading-110 -tracking-2 font-medium">
                                            {post.title}
                                        </h2>

                                        <p className="max-w-[36ch] mt-4 md:mt-6 xl:mt-8">
                                            {post.text}
                                        </p>
                                    </div>
                                </div>

                                <div className="col-span-6 md:col-[span_2/-1] max-md:row-1 place-items-end">
                                    <div className="text-13 md:text-14 font-medium">
                                        {post.date}
                                    </div>
                                </div>
                            </div>
                        ))}
                    </ImagePreviewArea>
                </div>
            </PageHero>
        </PageLayout>
    );
}
