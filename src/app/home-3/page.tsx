import type { Metadata } from 'next';
import { Fragment, type CSSProperties } from 'react';

import { ImageCardBlog, Marquee, Parallax, TestimonialCircle } from '@/components/blocks';
import { PageLayout } from '@/components/layouts/PageLayout';
import {
    CTA3,
    Hero3,
    ImageSection,
    PortfolioScroll2,
    ServicesAccordion3,
    StepsScroll,
} from '@/components/sections';
import { Button, Image, Plus, Subtitle } from '@/components/ui';
import { blogPosts3 } from '@/data/blogPosts';
import { general } from '@/data/general';
import { home3 } from '@/data/home3';
import { projectsScroll2 } from '@/data/projects';
import { services1 } from '@/data/services';
import { steps3 } from '@/data/steps';
import { routes } from '@/lib/routes';
import { siteUrl } from '@/lib/site';

export const metadata: Metadata = {
    title: { absolute: general.name },
    description: home3.hero.text,
    alternates: { canonical: siteUrl(`${routes.home3}/`) },
    openGraph: {
        title: general.name,
        description: home3.hero.text,
        url: siteUrl(routes.home3),
    },
};

/** Port of `plinth-html/src/pages/home-3.astro`. */
export default function Home3Page() {
    return (
        <PageLayout mainClassName="bg-white dark:bg-dark-2" headerProps={{ hasThemeSwitcher: true }}>
            <Hero3 />

            <section className="pt-10 md:pt-30 lg:pt-50 pb-section-md">
                <div
                    data-anim-container
                    className="grid-main-full items-center gap-y-10 md:gap-y-15"
                >
                    <div className="col-[screen-start/screen-end] md:col-[screen-start/span_6] lg:col-[screen-start/span_5] px-1 sm:px-5 md:px-0 lg:pr-10">
                        <div className="grid max-sm:grid-cols-[1fr_0.7fr] max-md:grid-cols-2 max-md:gap-1 md:*:col-1 md:*:row-1 lg:pb-25">
                            <div>
                                <div
                                    data-anim="img-center delay-2"
                                    style={{ '--rounded': '0px' } as CSSProperties}
                                    className="overflow-clip w-full aspect-2/3 sm:aspect-3/5 lg:aspect-2/3 rounded-20 md:rounded-32 md:rounded-l-none"
                                >
                                    <Parallax className="size-full" factor={0.2}>
                                        <Image
                                            src={home3.about.images.first.src}
                                            alt={home3.about.images.first.alt}
                                            sizes="(min-width: 1024px) 40vw, (min-width: 768px) 50vw, 100vw"
                                            className="size-full object-cover"
                                        />
                                    </Parallax>
                                </div>
                            </div>

                            <div className="relative md:place-self-end md:mr-[40px] md:mb-[-60px] lg:mr-[-80px] lg:mb-[-100px]">
                                <div data-anim="img-center delay-3">
                                    <Parallax
                                        className="overflow-clip md:w-[160px] xl:w-[340px] aspect-2/3 sm:aspect-3/4 rounded-24"
                                        factor={0.1}
                                    >
                                        <Image
                                            src={home3.about.images.second.src}
                                            alt={home3.about.images.second.alt}
                                            sizes="(min-width: 1280px) 340px, (min-width: 768px) 160px, 40vw"
                                            className="size-full object-cover"
                                        />
                                    </Parallax>
                                </div>
                            </div>
                        </div>
                    </div>

                    <div className="col-[container-start/container-end] md:col-[span_6/container-end] lg:col-[span_6/container-end] md:px-0 sm:px-5">
                        <Subtitle
                            data-anim="slide-up delay-5"
                            className="mb-7 md:mb-10 lg:mb-15"
                        >
                            {home3.about.subtitle}
                        </Subtitle>

                        <h2
                            data-anim="split-text delay-9"
                            className="max-w-[17ch] text-28 md:text-32 lg:text-48 xl:text-60 leading-100"
                        >
                            {home3.about.title.map((segment, index) => (
                                <Fragment key={segment.text}>
                                    {index > 0 ? ' ' : null}
                                    <span
                                        className={
                                            'muted' in segment && segment.muted
                                                ? 'opacity-40'
                                                : undefined
                                        }
                                    >
                                        {segment.text}
                                    </span>
                                </Fragment>
                            ))}
                        </h2>

                        <p
                            data-anim="split-text delay-13"
                            className="max-w-[50ch] xl:text-18 mt-6 md:mt-10 lg:mt-15"
                        >
                            {home3.about.text}
                        </p>

                        <div data-anim="slide-up delay-13" className="mt-10 md:mt-12 lg:mt-15">
                            <Plus size="xs" line="sm" color="text-content-base" />
                        </div>
                    </div>
                </div>
            </section>

            <PortfolioScroll2 items={projectsScroll2.slice(0, 4)} />

            <section className="pt-section-lg pb-section-md">
                <div data-anim-container className="container">
                    <div data-anim="slide-up delay-1" className="grid md:justify-items-center md:text-center">
                        <div className="relative">
                            {/* Reference typo: `-trakcing-3` is inert, kept for 1:1 parity. */}
                            <h2 className="text-60 sm:text-72 md:text-80 lg:text-100 xl:text-120 leading-90 -trakcing-3">
                                {home3.services.title[0]}
                                <br />
                                {home3.services.title[1]}
                            </h2>

                            <div className="absolute top-0 left-[calc(100%+12px)] hidden md:block text-32 font-semibold leading-85 -tracking-2 opacity-50">
                                {home3.services.count}
                            </div>
                        </div>

                        <div className="hidden md:block size-1.5 rounded-full bg-surface-3 mt-8 md:mt-12 lg:mt-15" />

                        <p className="max-w-[45ch] mt-6 md:mt-8 lg:mt-10">
                            {home3.services.text.lead}{' '}
                            <span className="text-title-1 font-medium">
                                {home3.services.text.highlight}
                            </span>{' '}
                            {home3.services.text.tail}
                        </p>
                    </div>

                    <ServicesAccordion3 data={services1} className="pt-section-inner-lg" />
                </div>
            </section>

            <section className="pt-section-md pb-section-lg">
                <div className="container">
                    <TestimonialCircle />
                </div>
            </section>

            <ImageSection data={home3.image} />

            <StepsScroll
                title={home3.works.title}
                text={home3.works.text}
                titles={home3.works.steps}
                items={steps3}
            />

            <div className="pt-section-sm pb-section-md opacity-15 md:-space-y-2">
                <Marquee variant="stack" data-direction="left" data-speed="120" />

                <Marquee variant="stack" data-direction="right" data-speed="160" />
            </div>

            <section className="pt-section-md pb-section-md">
                <div className="container">
                    <div className="grid-main">
                        <div className="col-span-full md:col-span-6">
                            <div className="text-14 sm:text-16 leading-100 font-medium">
                                {home3.news.years}
                            </div>
                        </div>

                        <div className="col-span-full md:col-span-6 lg:col-span-4">
                            <h2 className="text-24 max-md:mt-6">{home3.news.title}</h2>

                            <p className="max-w-[24ch] mt-3 md:mt-5">{home3.news.text}</p>
                        </div>

                        <div className="col-span-full md:col-[7/span_6] lg:col-[span_2/-1]">
                            <div className="flex lg:justify-end mt-6 lg:mt-0">
                                <Button
                                    href={home3.news.button.href}
                                    className="-sm -solid -button-type-1"
                                >
                                    {home3.news.button.label}
                                </Button>
                            </div>
                        </div>
                    </div>

                    <div className="grid-main gap-1 pt-section-inner-md">
                        {blogPosts3.map((post, index) => (
                            <div
                                key={post.title}
                                className="col-span-full sm:col-span-6 xl:col-span-3"
                            >
                                <ImageCardBlog
                                    variant="md"
                                    data={post}
                                    className={post.className}
                                    data-anim={`slide-up delay-${index + 1}`}
                                />
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            <CTA3
                className="pt-section-md pb-section-lg"
                subtitle={home3.cta.subtitle}
                title={home3.cta.title}
                button={home3.cta.button}
            />
        </PageLayout>
    );
}
