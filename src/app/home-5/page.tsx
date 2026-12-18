import type { Metadata } from 'next';
import type { Route } from 'next';
import Link from 'next/link';

import { ClientCard, HoverCharsMask, ImagePreviewArea } from '@/components/blocks';
import { Footer2 } from '@/components/global/Footer2';
import { PageLayout } from '@/components/layouts/PageLayout';
import {
    Hero5,
    ImageSection,
    ServicesAccordion,
    Stats,
    VideoAutoplay,
} from '@/components/sections';
import { Image } from '@/components/ui';
import { clientsPersonal } from '@/data/clients';
import { general } from '@/data/general';
import { home5 } from '@/data/home5';
import { projectsBase } from '@/data/projects';
import { statsPersonal } from '@/data/stats';
import { routes } from '@/lib/routes';
import { siteUrl } from '@/lib/site';

export const metadata: Metadata = {
    title: { absolute: general.name },
    description: home5.hero.text,
    alternates: { canonical: siteUrl(`${routes.home5}/`) },
    openGraph: {
        title: general.name,
        description: home5.hero.text,
        url: siteUrl(routes.home5),
    },
};

const projects = projectsBase.slice(0, 3);

/** Port of `plinth-html/src/pages/home-5.astro`. */
export default function Home5Page() {
    return (
        <PageLayout
            mainClassName="bg-white dark:bg-dark-2"
            headerProps={{ hasThemeSwitcher: true, logo: 'V - H' }}
            footer={<Footer2 className="bg-white dark:bg-dark-2" />}
        >
            <Hero5 />

            <div className="pt-6 lg:pt-20" />

            <ImageSection data={home5.image} />

            <section className="pt-section-lg pb-section-md">
                <div className="container">
                    <ImagePreviewArea className="grid-main gap-y-15 lg:gap-y-0 lg:*:first:pt-0 lg:*:last:pb-0">
                        {projects.map((project) => (
                            <div
                                key={project.title}
                                className="col-span-full sm:col-span-6 lg:col-span-full relative z-0 lg:py-20"
                                data-image={project.img.portrait}
                                data-hover-tr
                            >
                                <Link
                                    href={project.url as Route}
                                    className="absolute inset-0 z-1"
                                    aria-label={project.title}
                                />

                                <div className="flex justify-between items-center">
                                    <div className="size-1.5 bg-surface-3 rounded-full" />

                                    <h2 className="text-40 sm:text-40 lg:text-100 -tracking-3 font-medium">
                                        <HoverCharsMask
                                            text={project.title}
                                            variant="md"
                                            hoverTrigger="[data-hover-tr]"
                                        />
                                    </h2>

                                    <div className="size-1.5 bg-surface-3 rounded-full" />
                                </div>

                                <div className="lg:hidden relative overflow-clip w-full aspect-3/4 rounded-20 md:rounded-24 my-6">
                                    <Image
                                        src={project.img.portrait}
                                        alt={project.alt}
                                        sizes="(min-width: 640px) 50vw, 100vw"
                                        className="size-full object-cover"
                                    />
                                </div>

                                <div className="hidden lg:block h-px w-full bg-line-1 mt-5 lg:mt-10" />

                                <div className="flex flex-wrap justify-center gap-2 md:gap-3 max-w-[260px] mt-5 lg:mt-10 mx-auto">
                                    {project.tags.slice(0, 3).map((tag) => (
                                        <div
                                            key={tag}
                                            className="text-12 md:text-14 lg:text-16 leading-100 font-medium text-body-1"
                                        >
                                            {tag}
                                        </div>
                                    ))}
                                </div>
                            </div>
                        ))}
                    </ImagePreviewArea>
                </div>
            </section>

            <section className="pt-section-md pb-section-md">
                <div data-anim-container className="container">
                    <div className="grid-main gap-y-10 md:gap-y-12">
                        <div className="col-span-full lg:col-span-3">
                            <div
                                data-anim="split-text delay-1"
                                className="text-12 md:text-14 leading-100 tracking-2 font-medium uppercase"
                            >
                                {home5.about.label}
                            </div>

                            <p data-anim="split-text delay-2" className="max-w-[32ch] mt-4 lg:mt-6">
                                {home5.about.intro}
                            </p>
                        </div>

                        <div className="col-span-full lg:col-[7/span_6]">
                            <h2
                                data-anim="split-text delay-4"
                                className="text-28 sm:text-32 md:text-40 leading-120 font-medium"
                            >
                                <span className="opacity-40">{home5.about.muted}</span>{' '}
                                {home5.about.heading}
                            </h2>

                            <p
                                data-anim="split-text delay-7"
                                className="max-w-[48ch] md:text-18 mt-8 md:mt-10 xl:mt-12"
                            >
                                {home5.about.text}
                            </p>
                        </div>
                    </div>
                </div>
            </section>

            <div className="container">
                <div className="h-px w-full bg-line-1" />
            </div>

            <Stats data={statsPersonal} variant="lg" className="pt-section-md pb-section-lg" />

            <VideoAutoplay data={{ src: home5.video }} />

            <ServicesAccordion className="pt-section-lg pb-section-md" />

            <div className="pt-section-md pb-section-sm">
                <div className="container">
                    <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-1 lg:gap-4">
                        {clientsPersonal.map((client, index) => (
                            <ClientCard
                                key={`${client.img}-${index}`}
                                size="loose"
                                noCaptions
                                index={index + 1}
                                className="aspect-1/1 bg-card-2"
                                data-anim="slide-up delay-1"
                                {...client}
                            />
                        ))}
                    </div>
                </div>
            </div>
        </PageLayout>
    );
}
