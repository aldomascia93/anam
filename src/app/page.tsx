import type { Metadata } from 'next';

import { BlogCard, Glare, SingleQuote, TestimonialFull } from '@/components/blocks';
import { PageLayout } from '@/components/layouts/PageLayout';
import {
    CTA,
    Hero,
    ImageSection,
    PricingSection,
    SectionShift,
    ServicesLinks,
    SimpleScroll,
    StepsSection,
    VideoSection,
} from '@/components/sections';
import { Button, SectionTitle, Subtitle } from '@/components/ui';
import { blogPosts2 } from '@/data/news';
import { shows } from '@/data/shows';
import { general } from '@/data/general';
import { home1 } from '@/data/home1';
import { routes } from '@/lib/routes';
import { siteUrl } from '@/lib/site';

export const metadata: Metadata = {
    title: { absolute: general.name },
    description: home1.hero.text,
    alternates: { canonical: siteUrl(`${routes.home}`) },
    openGraph: {
        title: general.name,
        description: home1.hero.text,
        url: siteUrl(routes.home),
    },
};

/** Home dell'accademia. */
export default function HomePage() {
    return (
        <PageLayout
            mainClassName="bg-white dark:bg-dark-2"
            headerProps={{ hasThemeSwitcher: true }}
        >
            <Hero />

            <section className="pt-section-lg pb-section-md bg-section-1">
                <div className="container">
                    <SectionTitle
                        data-anim="slide-up delay-1"
                        subtitle={home1.shows.subtitle}
                        title={home1.shows.title}
                    >
                        <Button
                            href={home1.shows.button.href}
                            className="-sm -solid -button-type-1 lg:self-end"
                        >
                            {home1.shows.button.label}
                        </Button>
                    </SectionTitle>

                    <div className="grid-main max-md:gap-x-4 gap-y-10 pt-section-inner-md">
                        {shows.slice(0, 3).map((show) => (
                            <div key={show.slug} className="col-span-full md:col-span-6 lg:col-span-4">
                                <BlogCard
                                    url={show.url}
                                    date={show.date}
                                    timeToRead={show.location}
                                    img={show.img.portrait}
                                    alt={show.alt}
                                    title={show.title}
                                    imgClass="aspect-4/5"
                                />
                            </div>
                        ))}
                    </div>
                </div>
            </section>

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
