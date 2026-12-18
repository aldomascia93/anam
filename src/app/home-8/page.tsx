import type { Metadata } from 'next';
import Link from 'next/link';
import type { Route } from 'next';

import { Accordion, BlogCard, PortfolioFull2, Step, TestimonialFull2 } from '@/components/blocks';
import { PageLayout } from '@/components/layouts/PageLayout';
import { Hero8, VideoSection } from '@/components/sections';
import { Button, Image, Plus, SectionTitle, Subtitle } from '@/components/ui';
import { blogPosts4 } from '@/data/blogPosts';
import { general } from '@/data/general';
import { home8 } from '@/data/home8';
import { projectsBase, projectsScroll1 } from '@/data/projects';
import { servicesPage } from '@/data/services';
import { steps4 } from '@/data/steps';
import { routes } from '@/lib/routes';
import { siteUrl } from '@/lib/site';

export const metadata: Metadata = {
    title: { absolute: general.name },
    description: home8.hero.text,
    alternates: { canonical: siteUrl(`${routes.home8}/`) },
    openGraph: {
        title: general.name,
        description: home8.hero.text,
        url: siteUrl(routes.home8),
    },
};

const projects = projectsScroll1.slice(0, 3);

/** Port of `plinth-html/src/pages/home-8.astro`. */
export default function Home8Page() {
    return (
        <PageLayout
            mainClassName="bg-section-1 dark relative z-0"
            footerProps={{ className: 'dark', bg: '' }}
        >
            <Hero8 />

            <section className="pt-25 lg:pt-80">
                <div className="container">
                    <div data-anim-container className="flex flex-col items-center text-center">
                        <h2
                            data-anim="split-text delay-1"
                            className="max-w-[24ch] text-32 md:text-40 xl:text-60 leading-100 -tracking-3"
                        >
                            {home8.intro.title}
                        </h2>

                        <div
                            data-anim="slide-up delay-4"
                            className="text-20 sm:text-32 leading-85 -tracking-2 font-semibold text-content-1 mt-8 md:mt-12"
                        >
                            {home8.intro.counter}
                        </div>
                    </div>
                </div>

                <div className="space-y-25 md:space-y-45 mt-20 lg:mt-30">
                    {projects.map((project) => (
                        <PortfolioFull2
                            key={project.title}
                            data={project}
                        />
                    ))}
                </div>

                <Link
                    href={home8.projects.href as Route}
                    className="flex justify-between items-center border-y border-line-1 gap-6 py-6 md:py-10 mt-20 lg:mt-45 px-(--header-x)"
                >
                    <div className="text-20 font-medium">{home8.projects.count}</div>

                    <div className="text-20 md:text-40 font-medium -tracking-3">
                        {home8.projects.all}
                    </div>

                    <Plus size="xs" line="sm" color="text-title-1" />
                </Link>
            </section>

            <section className="pt-section-xl pb-section-xl">
                <div className="container">
                    <TestimonialFull2 />
                </div>
            </section>

            <VideoSection
                img="misc/4.webp"
                alt="Still from the studio showreel"
                title={
                    <>
                        A quick look at
                        <br className="hidden md:block" /> what we do best
                    </>
                }
            />

            <section className="overflow-clip pt-section-lg pb-section-md">
                <div className="container space-y-25 md:space-y-40">
                    {servicesPage.map((service, serviceIndex) => (
                        <div
                            key={service.title}
                            data-anim-container
                            className="grid-main gap-y-10"
                        >
                            <div className="col-span-full md:col-span-4 lg:col-span-2 max-md:order-2">
                                <div
                                    data-anim="slide-up delay-1"
                                    className="hidden md:block text-120 leading-80 -tracking-1 font-medium"
                                >
                                    {String(serviceIndex + 1).padStart(2, '0')}
                                </div>

                                <div className="md:mt-15">
                                    <div
                                        data-anim="slide-up delay-2"
                                        className="text-12 leading-100 tracking-2 font-medium uppercase text-content-1"
                                    >
                                        {home8.services.related}
                                    </div>

                                    <div className="grid gap-1 mt-5 md:mt-8">
                                        {service.relatedProjects.map((projectIndex, index) => {
                                            const project = projectsBase[projectIndex];

                                            if (!project) return null;

                                            return (
                                                <Link
                                                    key={project.title}
                                                    href={project.url as Route}
                                                    className="overflow-clip relative z-0 h-[80px] rounded-16 md:rounded-24"
                                                >
                                                    <div
                                                        data-anim={`img-center delay-${index + 2}`}
                                                        className="size-full"
                                                    >
                                                        <Image
                                                            src={project.img.wide}
                                                            alt={project.alt}
                                                            sizes="(min-width: 768px) 22vw, 100vw"
                                                            className="size-full object-cover"
                                                        />
                                                    </div>

                                                    <div className="absolute inset-0 bg-black/20" />

                                                    <div className="absolute inset-0 z-1 flex justify-center items-center text-center">
                                                        <div
                                                            data-anim={`fade delay-${index + 5}`}
                                                            className="max-w-[8ch] text-24 leading-100 -tracking-2 font-medium text-white"
                                                        >
                                                            {project.title}
                                                        </div>
                                                    </div>
                                                </Link>
                                            );
                                        })}
                                    </div>
                                </div>
                            </div>

                            <div className="col-span-full md:col-[7/-1] max-md:order-1">
                                <div
                                    data-anim="split-text delay-1"
                                    className="text-14 md:text-16 font-medium -tracking-2 mb-6 sm:mb-8 lg:mb-15"
                                >
                                    {home8.services.label}
                                </div>

                                <h2
                                    data-anim="split-text delay-2"
                                    className="max-w-[16ch] text-32 sm:text-48 lg:text-60"
                                >
                                    {service.title}
                                </h2>

                                <p
                                    data-anim="split-text delay-4"
                                    className="max-w-[40ch] mt-5 md:mt-6 lg:mt-10"
                                >
                                    {service.text}
                                </p>

                                <Accordion
                                    className="*:first:border-t mt-8 sm:mt-12 lg:mt-15"
                                    itemClassName="border-b border-line-1 py-5 sm:py-6 md:py-7"
                                    animateDelayStart={6}
                                    items={service.accordion.slice(0, 3).map((item) => ({
                                        trigger: (
                                            <div className="flex items-center gap-3">
                                                <span className="size-1.5 rounded-full bg-surface-3" />

                                                <div className="text-16 md:text-20 font-medium">
                                                    {item.title}
                                                </div>
                                            </div>
                                        ),
                                        content: (
                                            <div className="pt-3 md:pt-6">
                                                <div className="max-w-[540px]">
                                                    <p>{item.text}</p>
                                                </div>
                                            </div>
                                        ),
                                    }))}
                                />
                            </div>
                        </div>
                    ))}
                </div>
            </section>

            <section className="overflow-clip pt-section-md pb-section-lg">
                <div className="container">
                    <div className="grid-main">
                        <div data-anim="slide-up delay-1" className="col-span-full md:col-span-6">
                            <Subtitle>{home8.values.subtitle}</Subtitle>
                        </div>

                        <div data-anim="split-text delay-1" className="col-span-full md:col-span-6">
                            <h2 className="max-w-[20ch] text-24 leading-120 max-md:mt-6">
                                {home8.values.title}
                            </h2>
                        </div>
                    </div>

                    <div
                        data-anim-container
                        className="grid-main gap-y-8 md:gap-y-25 pt-section-inner-lg"
                    >
                        {steps4.map((step, index) =>
                            step.empty ? (
                                <div
                                    key={`empty-${index}`}
                                    className="hidden lg:block lg:col-span-3"
                                />
                            ) : (
                                <div key={step.number} className="col-span-6 lg:col-span-3">
                                    <Step
                                        className="max-w-[280px]"
                                        number={step.number}
                                        title={step.title}
                                        text={step.text}
                                    />
                                </div>
                            ),
                        )}
                    </div>
                </div>
            </section>

            <section className="pt-section-md pb-section-lg">
                <div className="container">
                    <SectionTitle
                        subtitle={home8.news.subtitle}
                        title={home8.news.title}
                        data-anim="slide-up delay-1"
                    >
                        <Button
                            href={home8.news.button.href}
                            className="-sm -solid -button-type-1 lg:self-end"
                        >
                            {home8.news.button.label}
                        </Button>
                    </SectionTitle>

                    <div className="grid-main gap-x-3 gap-y-10 pt-section-inner-md">
                        {blogPosts4.map((post) => (
                            <div key={post.title} className="col-span-6 lg:col-span-3">
                                <BlogCard {...post} />
                            </div>
                        ))}
                    </div>
                </div>
            </section>
        </PageLayout>
    );
}
