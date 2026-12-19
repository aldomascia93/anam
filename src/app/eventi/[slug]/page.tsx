import type { Metadata, Route } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';

import { BlogContent } from '@/components/blocks';
import { PageLayout } from '@/components/layouts/PageLayout';
import { ImageSection } from '@/components/sections';
import { Button } from '@/components/ui';
import { general } from '@/data/general';
import { getNews, getNewsNeighbours, news, newsLabels } from '@/data/news';
import { JsonLd } from '@/components/seo';
import { eventJsonLd, ogDefaults } from '@/lib/seo';
import { siteUrl } from '@/lib/site';

export const dynamicParams = false;

type NewsPageProps = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
    return news.map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({ params }: NewsPageProps): Promise<Metadata> {
    const { slug } = await params;
    const post = getNews(slug);

    if (!post) return {};

    return {
        title: post.title,
        description: post.text,
        alternates: { canonical: siteUrl(`${post.url}/`) },
        openGraph: {
            ...ogDefaults,
            title: `${post.title} — ${general.name}`,
            description: post.text,
            url: siteUrl(post.url),
        },
    };
}

export default async function NewsArticlePage({ params }: NewsPageProps) {
    const { slug } = await params;
    const post = getNews(slug);

    if (!post) notFound();

    const { prev, next } = getNewsNeighbours(slug);

    const eventData = eventJsonLd({
        name: post.title,
        description: post.text,
        startDate: post.startDate,
        location: post.location,
        url: post.url,
    });

    return (
        <PageLayout
            mainClassName="bg-section-1"
            headerProps={{ hasThemeSwitcher: true }}
        >
            {eventData ? <JsonLd data={eventData} /> : null}
            <section data-anim-container className="pt-25 lg:pt-60 pb-8 lg:pb-25">
                <div className="container">
                    <div className="grid-main">
                        <div className="col-span-full lg:col-span-3">
                            <div data-anim="slide-up" className="text-12 uppercase tracking-2">
                                {post.date}
                            </div>
                        </div>

                        <div className="col-span-full lg:col-span-7">
                            <div
                                data-anim="slide-up"
                                className="flex items-center gap-3 mb-6 md:mb-12"
                            >
                                {post.tags.map((tag) => (
                                    <div key={tag} className="text-12 uppercase tracking-2">
                                        {tag}
                                    </div>
                                ))}
                            </div>

                            <h1
                                data-anim="split-text delay-1"
                                className="max-w-[16ch] text-48 lg:text-60 xl:text-80 leading-100 lg:leading-90 -tracking-3 font-medium"
                            >
                                {post.title}
                            </h1>

                            <p
                                data-anim="split-text delay-3"
                                className="max-w-[50ch] text-18 md:text-21 leading-160 mt-6 sm:mt-10 lg:mt-15"
                            >
                                {post.text}
                            </p>
                        </div>

                        <div className="col-span-full lg:col-[span_2/-1] max-lg:row-2 lg:justify-items-end">
                            <div data-anim="slide-up" className="text-12 uppercase tracking-2">
                                {[post.time, post.location].filter(Boolean).join(' · ')}
                            </div>
                        </div>
                    </div>
                </div>

                <div className="px-2 mt-12 md:mt-20 xl:mt-25">
                    <ImageSection
                        data-anim="slide-up delay-3"
                        className="rounded-20 md:rounded-32"
                        data={{ src: post.img, alt: post.alt }}
                    />
                </div>
            </section>

            <section className="pb-30">
                <div className="container">
                    <div className="grid-main">
                        <div className="col-span-full lg:col-[4/span_6]">
                            <div className="space-y-15 sm:space-y-20 lg:space-y-25">
                                <BlogContent>
                                    {post.body.map((section, index) => (
                                        <div
                                            key={section.heading ?? index}
                                            className={index === 0 ? 'space-y-10' : 'space-y-10 mt-18'}
                                        >
                                            {section.heading ? (
                                                <h2 className="text-48 leading-100 font-medium">
                                                    {section.heading}
                                                </h2>
                                            ) : null}

                                            {section.paragraphs.map((paragraph) => (
                                                <p key={paragraph}>{paragraph}</p>
                                            ))}
                                        </div>
                                    ))}
                                </BlogContent>

                                {post.link ? (
                                    <div>
                                        <Button href={post.link.href} className="-solid -button-type-1">
                                            {post.link.label}
                                        </Button>
                                    </div>
                                ) : null}

                                <div>
                                    <div className="w-full h-px bg-line-1" />

                                    <div className="grid sm:grid-cols-2 gap-y-6 py-6 lg:py-10">
                                        <div>
                                            <div className="text-12 leading-100 font-medium uppercase tracking-2 text-content-1 mb-3 lg:mb-4">
                                                {newsLabels.prev}
                                            </div>

                                            <Link
                                                href={prev.url as Route}
                                                className="block max-w-[260px] py-1 text-18 md:text-20 leading-120 -tracking-2 font-medium underline-offset-4 decoration-transparent underline transition-[text-decoration-color] duration-300 hover:decoration-current"
                                            >
                                                {prev.title}
                                            </Link>
                                        </div>

                                        <div className="sm:justify-items-end sm:text-right">
                                            <div className="text-12 leading-100 font-medium uppercase tracking-2 text-content-1 mb-3 lg:mb-4">
                                                {newsLabels.next}
                                            </div>

                                            <Link
                                                href={next.url as Route}
                                                className="block max-w-[260px] py-1 text-18 md:text-20 leading-120 -tracking-2 font-medium underline-offset-4 decoration-transparent underline transition-[text-decoration-color] duration-300 hover:decoration-current"
                                            >
                                                {next.title}
                                            </Link>
                                        </div>
                                    </div>

                                    <div className="w-full h-px bg-line-1" />
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>
        </PageLayout>
    );
}
