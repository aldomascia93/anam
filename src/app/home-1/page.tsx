import type { Metadata } from 'next';
import Link from 'next/link';
import type { Route } from 'next';

import { BlogCard, ClientCard, Glare, LocalTime, SingleQuote, TestimonialFull } from '@/components/blocks';
import { PageLayout } from '@/components/layouts/PageLayout';
import {
    CTA,
    Hero,
    ImageSection,
    ImageStackSection,
    PricingSection,
    SectionShift,
    ServicesLinks,
    SimpleScroll,
    StepsSection,
    VideoSection,
} from '@/components/sections';
import { Button, Plus, SectionTitle, Subtitle } from '@/components/ui';
import { blogPosts2 } from '@/data/blogPosts';
import { clients } from '@/data/clients';
import { general } from '@/data/general';
import { home1 } from '@/data/home1';
import { siteCopy } from '@/data/site';
import { routes } from '@/lib/routes';
import { siteUrl } from '@/lib/site';

export const metadata: Metadata = {
    title: { absolute: general.name },
    description: home1.hero.text,
    alternates: { canonical: siteUrl(`${routes.home1}/`) },
    openGraph: {
        title: general.name,
        description: home1.hero.text,
        url: siteUrl(routes.home1),
    },
};

/** Port of `plinth-html/src/pages/home-1.astro`. */
export default function Home1Page() {
    return (
        <PageLayout
            mainClassName="bg-white dark:bg-dark-2"
            headerProps={{ hasThemeSwitcher: true }}
            headerContent={
                <div
                    className="absolute grid-anchor-3 pointer-events-auto transition-opacity duration-300 delay-200 in-[.is-menuOpened]:opacity-0 in-[.is-menuOpened]:pointer-events-none"
                    data-header-scroll-toggle
                >
                    <div
                        className="-hide-on-scroll hidden lg:flex gap-3 text-12 leading-100 font-medium"
                        data-info
                    >
                        <LocalTime initial={siteCopy.header.localTimeInitial} />

                        <div className="text-content-1">{siteCopy.header.localTime}</div>
                    </div>
                </div>
            }
        >
            <Hero />

            <ImageStackSection />

            <div className="relative z-0 flex justify-between items-center border-y border-line-1 gap-6 bg-section-1 py-8 px-8">
                <Link
                    href={home1.projects.href as Route}
                    className="absolute inset-0 z-1"
                    aria-label={home1.projects.linkLabel}
                />

                <div className="text-20 font-medium">{home1.projects.count}</div>

                <div className="absolute inset-0">
                    <div className="grid-main-full items-center size-full">
                        <div className="col-[5/-1] px-5">
                            <div className="text-20 md:text-40 font-semibold -tracking-3">
                                {home1.projects.title}
                            </div>
                        </div>
                    </div>
                </div>

                <Plus size="xs" line="sm" color="text-title-1" />
            </div>

            <SectionShift className="relative pt-section-lg pb-section-md bg-section-1">
                <div data-anim-container className="container">
                    <div className="grid-main">
                        <div data-anim="slide-up" className="col-span-full md:col-span-3">
                            <div className="text-14 md:text-16 lg:text-18 font-medium text-content-1 leading-100">
                                {home1.about.years}
                            </div>
                        </div>

                        <div className="col-span-full lg:col-span-8">
                            <h2
                                data-anim="split-text delay-2"
                                className="max-w-[20ch] text-32 md:text-48 lg:text-60 xl:text-80 leading-95 -tracking-3 mt-6 lg:mt-0"
                            >
                                {home1.about.title}
                            </h2>

                            <div data-anim="slide-up delay-6" className="mt-12 lg:mt-18">
                                <div className="size-1.5 rounded-full bg-surface-1" />

                                <p className="max-w-[42ch] mt-6 sm:mt-8">{home1.about.text}</p>
                            </div>

                            <div data-anim="slide-up delay-7" className="mt-8 lg:mt-10">
                                <Button href={home1.about.button.href}>{home1.about.button.label}</Button>
                            </div>
                        </div>
                    </div>
                </div>

                <div className="lg:pt-[3vh]" />
            </SectionShift>

            <ImageSection data={home1.image} />

            <ServicesLinks className="pt-section-lg pb-section-md" />

            <section className="pt-section-md pb-section-lg">
                <div className="container">
                    <div data-anim="slide-up delay-1" className="grid-main">
                        <div className="col-span-full lg:col-span-3">
                            <Subtitle>{home1.clients.subtitle}</Subtitle>
                        </div>

                        <div className="col-span-full md:col-span-5">
                            <div>
                                <h2 className="text-14 lg:text-16 uppercase mt-6 lg:mt-0">
                                    {home1.clients.name}
                                </h2>

                                <p className="max-w-[280px] lg:mt-6 mt-4">
                                    {home1.clients.text}
                                </p>
                            </div>
                        </div>

                        <div className="col-span-full lg:col-span-4">
                            <div className="flex lg:justify-end text-12 md:text-14 lg:text-18 -tracking-3 font-medium mt-8 lg:mt-0">
                                {home1.clients.years}
                            </div>
                        </div>
                    </div>

                    <div className="grid-main pt-section-sm">
                        <div className="col-span-full lg:col-[4/span_9]">
                            <div
                                data-anim-container
                                className="grid grid-cols-2 lg:grid-cols-3 gap-1 drop-shadow-card-1"
                            >
                                {clients.map((client, index) => (
                                    <div key={client.img} data-anim="slide-up delay-1">
                                        <ClientCard index={index + 1} {...client} />
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            <VideoSection
                className="dark"
                img={home1.video.img}
                alt={home1.video.alt}
                title={
                    <>
                        {home1.video.title[0]}
                        <br className="hidden md:block" /> {home1.video.title[1]}
                    </>
                }
            />

            <section className="overflow-hidden pt-section-md">
                <div className="container">
                    <StepsSection />
                </div>
            </section>

            <section className="pt-section-md pb-section-lg">
                <div data-anim-container className="container">
                    <div className="pb-section-md">
                        <div data-anim="line delay-1" className="h-px w-full" />
                    </div>

                    <div className="grid-main">
                        <div className="col-span-full lg:col-span-3">
                            <Subtitle data-anim="slide-up delay-1">{home1.values.subtitle}</Subtitle>
                        </div>

                        <div className="col-span-full lg:col-span-8">
                            <h2 data-anim="slide-up delay-1" className="text-16 text-body-1 mt-3 lg:mt-0">
                                {home1.values.title}
                            </h2>

                            <SingleQuote
                                className="mt-10 lg:mt-18"
                                attrs={{
                                    text: { 'data-anim': 'split-text delay-4' },
                                    profile: { 'data-anim': 'slide-up delay-4' },
                                }}
                            />
                        </div>
                    </div>
                </div>
            </section>

            <div className="dark relative z-0">
                <div className="pointer-events-none overflow-x-clip absolute inset-0 -z-1 lg:px-2">
                    <div className="size-full lg:rounded-32 bg-section-1" />

                    <Glare className="top-0 right-0 z-2 translate-x-2/5 -translate-y-1/2" />
                    <Glare className="bottom-0 left-0 z-2 -translate-x-1/2 translate-y-1/2" />
                </div>

                <PricingSection className="pt-section-lg pb-section-md" />

                <div className="container">
                    <div className="w-full h-px bg-white/15" />
                </div>

                <section className="pt-section-md max-sm:pt-8 pb-section-lg">
                    <div className="container">
                        <CTA />
                    </div>
                </section>
            </div>

            <section className="relative z-1 pt-section-lg pb-section-md">
                <div className="container">
                    <TestimonialFull />
                </div>
            </section>

            <section className="pt-section-md pb-section-lg">
                <div className="container">
                    <SectionTitle
                        data-anim="slide-up delay-1"
                        subtitle={home1.insights.subtitle}
                        title={home1.insights.title}
                    >
                        <Button
                            href={home1.insights.button.href}
                            className="-sm -solid -button-type-1 lg:self-end"
                        >
                            {home1.insights.button.label}
                        </Button>
                    </SectionTitle>

                    <div className="grid-main max-md:gap-x-4 gap-y-10 pt-section-inner-md">
                        {blogPosts2.slice(0, 3).map((post) => (
                            <div key={post.title} className={post.gridClass}>
                                <BlogCard
                                    url={post.url}
                                    date={post.date}
                                    timeToRead={post.timeToRead}
                                    img={post.img}
                                    alt={post.alt}
                                    title={post.title}
                                    imgClass={post.imgClass}
                                />
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            <SimpleScroll data={home1.simpleScroll} />
        </PageLayout>
    );
}
