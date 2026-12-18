import type { Metadata } from 'next';
import type { Route } from 'next';
import Link from 'next/link';

import {
    AvatarsReview,
    ClientCard,
    ContactForm1,
    Faq,
    Glare,
    ImagePreviewArea,
    PortfolioCard2,
    QuoteCta,
    TestimonialCard2,
} from '@/components/blocks';
import { PageLayout } from '@/components/layouts/PageLayout';
import {
    CTA4,
    Hero4,
    ImageSection,
    PricingSwitchSection,
    ServicesList,
    SimpleScroll,
} from '@/components/sections';
import { Button, Image, Plus, SectionTitle, Subtitle, Video } from '@/components/ui';
import { blogPosts3 } from '@/data/blogPosts';
import { clients } from '@/data/clients';
import { faqQuestions } from '@/data/faq';
import { general } from '@/data/general';
import { home4 } from '@/data/home4';
import { projects4 } from '@/data/projects';
import { steps2 } from '@/data/steps';
import { team } from '@/data/team';
import { testimonialsCard1 } from '@/data/testimonials';
import { routes } from '@/lib/routes';
import { siteUrl } from '@/lib/site';

export const metadata: Metadata = {
    title: { absolute: general.name },
    description: home4.hero.text,
    alternates: { canonical: siteUrl(`${routes.home4}/`) },
    openGraph: {
        title: general.name,
        description: home4.hero.text,
        url: siteUrl(routes.home4),
    },
};

/** Port of `plinth-html/src/pages/home-4.astro`. */
export default function Home4Page() {
    const owner = team[0];
    const consultant = team[5];

    return (
        <PageLayout
            mainClassName="bg-white dark:bg-dark-2 isolate"
            headerProps={{ hasThemeSwitcher: true }}
        >
            <Hero4 />

            <div className="bg-white dark:bg-dark-2">
                <section className="pt-section-md pb-section-md">
                    <div className="container">
                        <div className="grid-main">
                            <div className="col-span-6">
                                <Subtitle>{home4.clients.subtitle}</Subtitle>
                            </div>

                            <div className="col-span-6 max-xl:justify-items-end">
                                <h2 className="text-12 lg:text-14 font-medium">
                                    {home4.clients.years}
                                </h2>
                            </div>
                        </div>

                        <div className="grid grid-cols-2 sm:grid-cols-3 xl:grid-cols-6 gap-1 drop-shadow-card-1 pt-6 md:pt-8 lg:pt-15">
                            {clients.map((client, index) => (
                                <ClientCard
                                    key={client.img}
                                    size="sm"
                                    index={index + 1}
                                    className="aspect-4/3 md:aspect-3/2 bg-card-1"
                                    {...client}
                                />
                            ))}
                        </div>
                    </div>
                </section>

                <section className="pt-section-sm pb-section-sm">
                    <div data-anim-container className="container">
                        <div className="grid-main">
                            <div className="col-span-full md:col-span-5 lg:col-span-6 max-md:order-2">
                                <div className="mt-18 md:mt-0" data-anim="slide-up delay-6">
                                    <Subtitle>{home4.values.subtitle}</Subtitle>

                                    <div className="mt-8 md:mt-10 lg:mt-15">
                                        <div className="max-w-[24ch] text-20 lg:text-24 xl:text-28 leading-120 -tracking-2 font-medium">
                                            <span className="inline-block w-[3ch] md:w-[4ch]" />
                                            {home4.values.quote}
                                        </div>

                                        <div className="flex items-center gap-3 sm:gap-4 mt-6 lg:mt-8">
                                            <Image
                                                src={owner.img.avatar}
                                                alt={owner.alt}
                                                width={48}
                                                height={48}
                                                sizes="48px"
                                                className="size-12 rounded-full object-cover"
                                            />

                                            <div>
                                                <div className="text-16 sm:text-18 leading-100 font-medium">
                                                    {owner.name}
                                                </div>

                                                <div className="text-12 leading-100 font-medium uppercase text-content-1 mt-2">
                                                    {owner.position}
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>

                            <div className="col-span-full md:col-[7/span_6] max-md:order-1">
                                <div>
                                    <h2
                                        data-anim="split-text delay-2"
                                        className="max-w-[18ch] text-32 sm:text-40 lg:text-40 xl:text-60 leading-105 -tracking-3"
                                    >
                                        {home4.values.heading}
                                    </h2>

                                    <div className="mt-10 md:mt-12 xl:mt-15">
                                        <AvatarsReview data-anim="slide-up delay-4" />

                                        <p
                                            className="max-w-[300px] mt-6"
                                            data-anim="slide-up delay-6"
                                        >
                                            {home4.values.text}
                                        </p>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </section>

                <section className="pt-section-md pb-section-md">
                    <div className="container">
                        <div className="dark grid-main gap-1">
                            {projects4.map((project) => (
                                <div key={project.title} className="col-span-full md:col-span-6">
                                    <PortfolioCard2
                                        data={project}
                                        className="aspect-2/3 lg:aspect-10/11"
                                        data-anim="slide-up delay-1"
                                    />
                                </div>
                            ))}
                        </div>

                        <Link
                            href={home4.projects.href as Route}
                            className="flex justify-between items-center gap-6 py-6 md:py-10 mt-20"
                        >
                            <Plus size="xs" line="sm" color="text-title-1" />

                            <div className="relative flex justify-center text-center">
                                <div className="text-20 md:text-32 font-semibold -tracking-3">
                                    {home4.projects.title}
                                </div>

                                <div className="absolute top-full text-16 font-semibold text-content-1 mt-3">
                                    {home4.projects.count}
                                </div>
                            </div>

                            <Plus size="xs" line="sm" color="text-title-1" />
                        </Link>
                    </div>
                </section>

                <ImageSection data={home4.image.first} />

                <ServicesList className="pt-section-lg pb-section-md" />

                <section className="pt-section-md pb-section-lg">
                    <div data-anim-container className="container">
                        <SectionTitle
                            subtitle={home4.testimonials.subtitle}
                            title={home4.testimonials.title}
                            data-anim="slide-up delay-1"
                        >
                            <Button
                                href={home4.testimonials.button.href}
                                className="-md -solid -button-type-1"
                            >
                                {home4.testimonials.button.label}
                            </Button>
                        </SectionTitle>

                        <div className="max-sm:scroll-snap-carousel-90% grid-main gap-1 pt-section-inner-sm drop-shadow-card-1">
                            {testimonialsCard1.map((testimonial, index) => (
                                <div
                                    key={testimonial.name}
                                    className="col-span-full sm:col-span-6 xl:col-span-3"
                                >
                                    <TestimonialCard2
                                        data-anim={`slide-up delay-${index + 1}`}
                                        {...testimonial}
                                    />
                                </div>
                            ))}
                        </div>
                    </div>
                </section>

                <ImageSection data={home4.image.second} />

                <div className="dark relative z-0">
                    <div className="pointer-events-none overflow-x-clip absolute inset-0 -z-1">
                        <div className="size-full bg-section-1" />

                        <Glare className="top-0 right-0 translate-x-2/5 -translate-y-1/2 z-2" />
                        <Glare className="bottom-0 left-0 -translate-x-1/2 translate-y-1/2 z-2" />
                    </div>

                    <section className="pt-section-lg pb-section-xl">
                        <div className="container">
                            <div className="grid-main">
                                <div className="col-span-full lg:col-span-3">
                                    <Subtitle>{home4.process.subtitle}</Subtitle>
                                </div>

                                <div className="col-span-full lg:col-span-9">
                                    <h2 className="text-60 sm:text-72 md:text-80 lg:text-100 xl:text-120 leading-95 -tracking-3 mt-6 lg:mt-0">
                                        {home4.process.title}
                                    </h2>

                                    <p className="max-w-[38ch] mt-6 lg:mt-8">
                                        {home4.process.textLead}{' '}
                                        <span className="font-medium text-title-1">
                                            {home4.process.textHighlight}
                                        </span>
                                    </p>

                                    <div className="size-1.5 rounded-full bg-surface-3 mt-15 md:mt-20 lg:mt-30" />
                                </div>
                            </div>

                            <div className="space-y-15 md:space-y-20 pt-section-inner-lg">
                                {steps2.map((step, index) => (
                                    <div key={step.title} data-anim-container className="grid-main">
                                        <div className="col-span-full lg:col-span-3">
                                            <div
                                                data-anim="slide-up"
                                                className="flex items-center gap-2 lg:gap-4 text-14 md:text-16 leading-100 font-medium text-content-1"
                                            >
                                                <span>Step</span>
                                                <span>
                                                    {String(index + 1).padStart(2, '0')}.
                                                </span>
                                            </div>
                                        </div>

                                        <div className="col-span-full lg:col-span-5">
                                            <div className="max-lg:mt-6">
                                                <h3
                                                    data-anim="split-text delay-1"
                                                    className="text-32 lg:text-40 font-medium"
                                                >
                                                    {step.title}
                                                </h3>

                                                <p
                                                    data-anim="split-text delay-2"
                                                    className="max-w-[32ch] mt-4 lg:mt-6"
                                                >
                                                    {step.text}
                                                </p>
                                            </div>
                                        </div>

                                        <div className="col-span-full lg:col-span-4">
                                            <div
                                                data-anim="img-center delay-1"
                                                className="overflow-clip relative aspect-4/3 rounded-20 lg:rounded-24 max-lg:mt-8"
                                            >
                                                <Image
                                                    src={step.img}
                                                    alt={step.alt}
                                                    sizes="(min-width: 1024px) 33vw, 100vw"
                                                    className="size-full object-cover"
                                                />
                                            </div>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </section>

                    <div className="container">
                        <div data-anim="line delay-1" className="h-px" />
                    </div>

                    <section className="pt-section-lg">
                        <div className="container">
                            <CTA4 />
                        </div>
                    </section>

                    <SimpleScroll data={home4.simpleScroll} />
                </div>

                <PricingSwitchSection />

                <section className="pt-section-sm pb-section-lg">
                    <div data-anim-container className="container">
                        <div className="grid-main gap-y-8">
                            <div className="col-span-full lg:col-span-4">
                                <div className="flex flex-col sm:max-lg:flex-row gap-8 sm:gap-20 justify-between h-full">
                                    <div data-anim="slide-up delay-1">
                                        <Subtitle className="mb-6 lg:mb-8">
                                            {home4.faq.subtitle}
                                        </Subtitle>

                                        <h2 className="text-48 sm:text-60 lg:text-72 xl:text-80">
                                            {home4.faq.title[0]}
                                            <br />
                                            {home4.faq.title[1]}
                                        </h2>
                                    </div>

                                    <div data-anim="slide-up delay-2">
                                        <div className="max-w-[28ch] text-14 md:text-16 lg:text-18 leading-120 -tracking-2 font-medium">
                                            <span className="inline-block w-[3ch] md:w-[4ch]" />
                                            {home4.faq.quote}
                                        </div>

                                        <div className="flex items-center gap-3 sm:gap-4 mt-4 lg:mt-6">
                                            <Image
                                                src={consultant.img.avatar}
                                                alt={consultant.alt}
                                                width={48}
                                                height={48}
                                                sizes="48px"
                                                className="size-12 rounded-full object-cover"
                                            />

                                            <div>
                                                <div className="text-16 sm:text-18 leading-100 font-medium">
                                                    {consultant.name}
                                                </div>

                                                <div className="text-12 leading-100 font-medium uppercase text-content-1 mt-2">
                                                    {consultant.position}
                                                </div>
                                            </div>
                                        </div>

                                        <Button
                                            href={home4.faq.button.href}
                                            className="-sm -outline -button-type-1 mt-6 md:mt-8 lg:mt-10"
                                        >
                                            {home4.faq.button.label}
                                        </Button>
                                    </div>
                                </div>
                            </div>

                            <div className="col-span-full lg:col-[7/-1]">
                                <div data-anim="slide-up delay-4">
                                    <p className="max-w-[28ch] mb-8 md:mb-12">
                                        {home4.faq.text}
                                    </p>

                                    <Plus size="xs" line="sm" />

                                    <Faq className="mt-8 md:mt-12" faq={faqQuestions} />
                                </div>
                            </div>
                        </div>
                    </div>
                </section>

                <ImageSection data={home4.image.third} />

                <section className="pt-section-lg pb-section-lg">
                    <div className="container">
                        <SectionTitle
                            subtitle={home4.news.subtitle}
                            title={home4.news.title}
                            text={home4.news.text}
                            data-anim="slide-up delay-1"
                        >
                            <Button
                                href={home4.news.button.href}
                                className="-sm -solid -button-type-1"
                            >
                                {home4.news.button.label}
                            </Button>
                        </SectionTitle>

                        <ImagePreviewArea className="*:last:border-0 *:first:pt-0 *:last:pb-0 pt-section-inner-lg">
                            {blogPosts3.slice(0, 3).map((post, index) => (
                                <div
                                    key={post.title}
                                    data-anim-container
                                    className="relative grid-main py-8 sm:py-10 lg:py-15 border-b border-line-1"
                                    data-image={post.img}
                                >
                                    <Link
                                        href={post.url as Route}
                                        className="absolute inset-0"
                                        aria-label={post.title}
                                    />

                                    <div className="col-span-6 md:col-span-3 max-md:row-1">
                                        <div
                                            data-anim="slide-up delay-1"
                                            className="flex items-center gap-2"
                                        >
                                            <div className="size-1 md:size-1.5 rounded-full bg-surface-1" />

                                            <div className="text-13 md:text-14 font-medium">
                                                Post {String(index + 1).padStart(2, '0')}.
                                            </div>
                                        </div>
                                    </div>

                                    <div className="col-span-full md:col-span-7">
                                        <div className="max-md:mt-6">
                                            <h3
                                                data-anim="split-text delay-1"
                                                className="max-w-[16ch] text-28 sm:text-32 xl:text-40 leading-110 -tracking-2 font-medium"
                                            >
                                                {post.title}
                                            </h3>

                                            <p
                                                data-anim="split-text delay-3"
                                                className="max-w-[36ch] mt-4 md:mt-6 xl:mt-8"
                                            >
                                                {post.text}
                                            </p>
                                        </div>
                                    </div>

                                    <div className="col-span-6 md:col-[span_2/-1] max-md:row-1 place-items-end">
                                        <div
                                            data-anim="slide-up delay-1"
                                            className="text-13 md:text-14 font-medium"
                                        >
                                            {post.date}
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </ImagePreviewArea>
                    </div>
                </section>

                <div className="dark relative z-0">
                    <div className="pointer-events-none overflow-x-clip absolute inset-0 -z-1 lg:px-2">
                        <div className="size-full lg:rounded-32 bg-section-1" />

                        <div className="overflow-clip absolute inset-0 z-1 lg:rounded-32">
                            <Video
                                autoPlay
                                muted
                                playsInline
                                loop
                                src="videos/bg.mp4"
                                className="contrast-120 grayscale-100 brightness-60 blur-[64px] size-full object-cover"
                                data-media
                            />
                        </div>

                        <Glare className="top-0 right-0 translate-x-2/5 -translate-y-1/2 z-2 dark:hidden" />
                    </div>

                    <section className="pt-section-lg pb-section-lg">
                        <div className="container">
                            <div className="grid-main gap-y-12">
                                <div className="col-span-full lg:col-span-4 xl:col-span-3 max-lg:order-2">
                                    <div className="sticky top-[10vh] flex flex-col justify-between gap-y-8 h-full max-h-[80vh]">
                                        <QuoteCta />

                                        <div className="grid gap-y-2">
                                            <div className="text-body-1">
                                                {home4.contact.details.email}
                                            </div>

                                            <div className="text-body-1">
                                                {home4.contact.details.phone}
                                            </div>

                                            <div className="text-body-1">
                                                {home4.contact.details.address[0]}
                                                <br />
                                                {home4.contact.details.address[1]}
                                            </div>
                                        </div>
                                    </div>
                                </div>

                                <div className="col-span-full lg:col-[5/-1] xl:col-[4/-1]">
                                    <div>
                                        <h2 className="max-w-[12ch] text-48 sm:text-60 md:text-80 lg:text-100 xl:text-120 leading-90">
                                            {home4.contact.heading}
                                        </h2>

                                        <p className="max-w-[32ch] mt-6 md:mt-8 lg:mt-10">
                                            {home4.contact.text}
                                        </p>
                                    </div>

                                    <div className="pt-12 sm:pt-15">
                                        <ContactForm1 />
                                    </div>
                                </div>
                            </div>
                        </div>
                    </section>
                </div>
            </div>
        </PageLayout>
    );
}
