import type { Metadata } from 'next';

import {
    AvatarsReview,
    ClientCard,
    Faq,
    ImageCardBlog,
    Marquee,
    PortfolioCard,
    QuoteCta,
    Slider,
    TestimonialCard,
} from '@/components/blocks';
import { PageLayout } from '@/components/layouts/PageLayout';
import {
    Hero2,
    SectionPin,
    SectionShift,
    ServicesAccordion2,
    SimpleScroll,
    Stats,
    VideoSection,
} from '@/components/sections';
import { Button, Plus, SectionTitle, Subtitle } from '@/components/ui';
import { blogPosts1 } from '@/data/blogPosts';
import { clients } from '@/data/clients';
import { faqQuestions } from '@/data/faq';
import { general } from '@/data/general';
import { home2 } from '@/data/home2';
import { projectsAsymetricGrid } from '@/data/projects';
import { services1 } from '@/data/services';
import { stats } from '@/data/stats';
import { testimonialsCard2 } from '@/data/testimonials';
import { routes } from '@/lib/routes';
import { siteUrl } from '@/lib/site';

export const metadata: Metadata = {
    title: { absolute: general.name },
    description: home2.hero.text,
    alternates: { canonical: siteUrl(`${routes.home2}/`) },
    openGraph: {
        title: general.name,
        description: home2.hero.text,
        url: siteUrl(routes.home2),
    },
};

/** Port of `plinth-html/src/pages/home-2.astro`. */
export default function Home2Page() {
    return (
        <PageLayout
            mainClassName="dark bg-dark-2"
            footerProps={{ className: 'dark' }}
            headerContent={
                <div className="absolute-center transition-opacity duration-300 delay-200 in-[.is-menuOpened]:opacity-0">
                    <div className="size-1.5 rounded-full bg-surface-3" />
                </div>
            }
        >
            <Hero2 />

            <Marquee className="pt-section-lg pb-section-md opacity-20" />

            <section className="pt-section-md">
                <div data-anim-container className="container">
                    <div className="grid-main gap-y-10 md:gap-y-12">
                        <div className="col-span-full lg:col-span-3">
                            <div data-anim="slide-up delay-2">
                                <Subtitle>{home2.values.subtitle}</Subtitle>

                                <AvatarsReview className="flex-col items-start gap-y-4 mt-8 lg:mt-12" />

                                <Button
                                    href={home2.values.button.href}
                                    className="-sm -solid -button-type-1 mt-6 lg:mt-8"
                                >
                                    {home2.values.button.label}
                                </Button>
                            </div>
                        </div>

                        <div className="col-span-full lg:col-span-9">
                            <h2
                                data-anim="split-text delay-2"
                                className="lg:text-60 md:text-48 text-28 leading-110"
                            >
                                {home2.values.title}
                            </h2>

                            <div
                                data-anim="line delay-5"
                                className="max-w-[588px] h-px mt-10 lg:mt-18"
                            />

                            <p
                                data-anim="split-text delay-6"
                                className="text-content-base/60 max-w-98 lg:mt-12 mt-8"
                            >
                                {home2.values.text}
                            </p>

                            <div
                                data-anim="slide-up delay-8"
                                className="flex lg:gap-15 md:gap-10 gap-6 lg:mt-12 mt-7"
                            >
                                {home2.values.stats.map((item) => (
                                    <div key={item.title}>
                                        <div className="text-32 sm:text-40 leading-120 -tracking-2 font-medium">
                                            {item.stat}
                                        </div>
                                        <div className="text-14 sm:text-16 text-content-base/60 leading-120 mt-2">
                                            {item.title}
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            <SectionPin className="pb-section-md bg-section-1">
                <Marquee
                    className="transition-opacity duration-300 h-screen grid place-items-center"
                    text={home2.projects.marquee}
                    data-section-pin-item
                />

                <div className="container">
                    <div className="grid-main max-lg:gap-8">
                        {projectsAsymetricGrid.map((project) => (
                            <div key={project.title} className={project.grid}>
                                <PortfolioCard data={project} />
                            </div>
                        ))}
                    </div>
                </div>
            </SectionPin>

            <section className="pt-section-lg pb-section-md">
                <div data-anim-container className="container">
                    <SectionTitle
                        variant="md"
                        subtitle={home2.services.subtitle}
                        title={home2.services.title.map((line, index) => (
                            <span key={line}>
                                {line}
                                {index < home2.services.title.length - 1 ? <br /> : null}
                            </span>
                        ))}
                    />

                    <ServicesAccordion2 data={services1} className="pt-section-inner-md" />

                    <div className="grid-main pt-15 sm:pt-25">
                        <div className="lg:col-start-4 col-span-full">
                            <div className="flex">
                                <Plus size="sm" line="md" />
                            </div>

                            <h4 className="max-w-[320px] text-20 leading-150 font-medium mt-8 lg:mt-15">
                                {home2.services.caption[0]}
                                <br className="hidden md:block" />
                                {home2.services.caption[1]}
                            </h4>

                            <Button
                                href={home2.services.button.href}
                                className="-md -outline -button-type-1 mt-5 sm:mt-6"
                            >
                                {home2.services.button.label}
                            </Button>
                        </div>
                    </div>
                </div>
            </section>

            <SectionShift className="pt-section-md pb-section-lg">
                <div className="container">
                    <div data-anim="slide-up delay-1" className="grid-main">
                        <div className="col-span-full sm:col-span-6 lg:col-span-3 sm:row-start-1">
                            <Subtitle className="mb-8 lg:mb-0">{home2.clients.subtitle}</Subtitle>
                        </div>

                        <div className="col-span-full md:col-span-7">
                            <h2 className="text-14 lg:text-16 uppercase">{home2.clients.name}</h2>

                            <p className="max-w-[32ch] mt-4 lg:mt-6">{home2.clients.text}</p>
                        </div>

                        <div className="col-span-full sm:col-[span_2/-1] sm:row-start-1">
                            <div className="flex md:justify-end mt-6 sm:mt-0">
                                <div className="text-14 lg:text-16 -tracking-2 font-medium">
                                    {home2.clients.years}
                                </div>
                            </div>
                        </div>
                    </div>

                    <div className="grid-main pt-section-inner-sm">
                        <div className="col-span-full lg:col-[4/-1]">
                            <div className="grid grid-cols-2 lg:grid-cols-3 gap-1">
                                {clients.map((client, index) => (
                                    <div key={client.img} data-anim="slide-up delay-1">
                                        <ClientCard index={index + 1} {...client} />
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>
                </div>
            </SectionShift>

            <VideoSection
                img={home2.video.img}
                alt={home2.video.alt}
                title={
                    <>
                        {home2.video.title[0]}
                        <br className="hidden md:block" /> {home2.video.title[1]}
                    </>
                }
            />

            <Stats data={stats} className="pt-section-md" />

            <section className="pb-section-lg">
                <div data-anim-container className="container">
                    <div className="pt-section-md pb-section-md">
                        <div data-anim="line delay-1" className="h-px w-full" />
                    </div>

                    <div className="grid-main gap-y-12">
                        <div className="col-span-full lg:col-span-3">
                            <div data-anim="fade delay-6">
                                <div className="text-14 md:text-16 leading-100 -tracking-3 font-medium uppercase">
                                    {home2.about.name}
                                </div>

                                <div className="max-w-70 text-14 leading-140 text-content-1 mt-4 lg:mt-5">
                                    {home2.about.tagline[0]} <br />
                                    {home2.about.tagline[1]}
                                </div>
                            </div>
                        </div>

                        <div className="col-span-full lg:col-span-8">
                            <h2
                                data-anim="split-text delay-4"
                                className="max-w-[40ch] text-28 sm:text-40 leading-120 font-medium"
                            >
                                <span className="opacity-50">{home2.about.titleLead}</span>{' '}
                                {home2.about.titleRest}
                            </h2>

                            <p
                                data-anim="split-text delay-6"
                                className="max-w-165 mt-8 md:mt-10"
                            >
                                {home2.about.text}
                            </p>
                        </div>
                    </div>
                </div>
            </section>

            <div className="container grid-main">
                <div className="lg:col-start-4">
                    <Plus size="sm" line="sm" />
                </div>
            </div>

            <SectionShift className="overflow-hidden pt-section-lg pb-section-md">
                <div data-anim-container className="container">
                    <SectionTitle
                        variant="md"
                        subtitle={home2.testimonials.subtitle}
                        titleClass="max-w-[14ch]"
                        title={home2.testimonials.title}
                        data-anim="slide-up delay-1"
                    />

                    <div className="grid-main pt-section-inner-lg max-sm:pt-6">
                        <div data-anim="slide-up delay-3" className="col-span-full lg:col-span-3">
                            <div className="flex flex-col md:max-lg:flex-row justify-between md:max-lg:items-end">
                                <div className="flex lg:flex-col max-lg:items-end gap-5 md:gap-8">
                                    <div className="text-100 md:text-112 xl:text-140 leading-90 -tracking-3 font-medium">
                                        {home2.testimonials.score}
                                    </div>

                                    <AvatarsReview className="flex-col items-start gap-y-4" />
                                </div>

                                <div className="flex mt-6 md:mt-8">
                                    <Button
                                        href={home2.testimonials.button.href}
                                        className="-md -outline -button-type-1 max-md:w-full"
                                    >
                                        {home2.testimonials.button.label}
                                    </Button>
                                </div>
                            </div>
                        </div>

                        <Slider
                            data-anim="slide-up delay-4"
                            data-module="slider"
                            className="lg:overflow-clip col-span-full lg:col-span-9 md:pr-[25vw] md:mr-[-25vw]"
                        >
                            {testimonialsCard2.map((testimonial) => (
                                <div
                                    key={testimonial.name}
                                    className="shrink-0 w-[85%] md:w-[60%] lg:w-[50%] xl:w-[40%]"
                                    data-slide
                                >
                                    <TestimonialCard className="h-full" {...testimonial} />
                                </div>
                            ))}
                        </Slider>
                    </div>
                </div>
            </SectionShift>

            <div className="lg:pt-20" />

            <SimpleScroll data={home2.simpleScroll} />

            <section className="pt-section-lg pb-section-md">
                <div data-anim-container className="container">
                    <SectionTitle
                        variant="md"
                        subtitle={home2.questions.subtitle}
                        subtitleSlot={
                            <div className="text-14 md:text-18 text-body-1 mb-4 lg:mb-0">
                                {home2.questions.year}
                            </div>
                        }
                        title={home2.questions.title}
                        titleClass="max-w-[14ch]"
                        data-anim="slide-up delay-1"
                    />

                    <div className="grid-main gap-y-12 pt-section-inner-md max-sm:pt-10">
                        <div className="col-span-full lg:col-span-3">
                            <QuoteCta data-anim="slide-up delay-2" />
                        </div>

                        <div className="col-span-full lg:col-start-4">
                            <Faq faq={faqQuestions} data-anim="slide-up delay-3" />
                        </div>
                    </div>
                </div>
            </section>

            <section className="pt-section-md pb-section-lg">
                <div data-anim-container className="container">
                    <SectionTitle
                        subtitle={home2.news.subtitle}
                        title={home2.news.title}
                        text={home2.news.text}
                        data-anim="slide-up delay-1"
                    >
                        <Button
                            href={home2.news.button.href}
                            className="-sm -solid -button-type-1"
                        >
                            {home2.news.button.label}
                        </Button>
                    </SectionTitle>

                    <div className="grid-main gap-1 blog-grid-2 pt-section-inner-md">
                        {blogPosts1.slice(0, 3).map((post, index) => (
                            <div
                                key={post.title}
                                className="blogGrid__item"
                                data-anim={`slide-up delay-${index + 2}`}
                            >
                                <ImageCardBlog
                                    variant="md"
                                    className="blogGrid__inner"
                                    data={post}
                                    titleTag="h2"
                                />
                            </div>
                        ))}
                    </div>
                </div>
            </section>
        </PageLayout>
    );
}
