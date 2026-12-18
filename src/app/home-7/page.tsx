import type { Metadata } from 'next';

import { PortfolioCard2 } from '@/components/blocks';
import { Footer2 } from '@/components/global/Footer2';
import { PageLayout } from '@/components/layouts/PageLayout';
import { Hero7, ImageSection } from '@/components/sections';
import { general } from '@/data/general';
import { home7 } from '@/data/home7';
import { projectsAsymetricGrid } from '@/data/projects';
import { servicesPersonal } from '@/data/services';
import { routes } from '@/lib/routes';
import { siteUrl } from '@/lib/site';

export const metadata: Metadata = {
    title: { absolute: general.name },
    description: home7.intro.lead,
    alternates: { canonical: siteUrl(`${routes.home7}/`) },
    openGraph: {
        title: general.name,
        description: home7.intro.lead,
        url: siteUrl(routes.home7),
    },
};

/** Port of `plinth-html/src/pages/home-7.astro`. */
export default function Home7Page() {
    return (
        <PageLayout
            mainClassName="dark relative z-0 bg-section-1"
            footer={<Footer2 className="dark" />}
        >
            <Hero7 />

            <div className="grid place-content-center py-20 md:py-60">
                <div className="grid justify-items-center gap-y-15 md:gap-y-20 px-5 md:px-10">
                    <p
                        data-anim="split-text delay-1"
                        className="max-w-[18ch] text-center text-32 md:text-40 xl:text-48 leading-110 font-medium -tracking-2 text-title-1 mx-auto"
                    >
                        {home7.intro.lead}
                    </p>

                    <span data-anim="slide-up delay-1" className="size-1.5 rounded-full bg-surface-3" />

                    <p
                        data-anim="split-text delay-1"
                        className="max-w-[18ch] text-center text-32 md:text-40 xl:text-48 leading-110 font-medium -tracking-2 text-title-1 mx-auto"
                    >
                        {home7.intro.second}
                    </p>
                </div>
            </div>

            <section className="pb-section-md px-5 lg:px-10">
                <div className="grid md:grid-cols-2 gap-2">
                    {projectsAsymetricGrid.map((project) => (
                        <PortfolioCard2
                            key={project.title}
                            data={project}
                            isTextHidden
                            className="aspect-2/3 lg:aspect-3/4"
                            titleTag="h2"
                        />
                    ))}
                </div>
            </section>

            <section className="pt-section-md pb-section-xl">
                <div className="container">
                    <div className="grid-main gap-y-15">
                        <div className="col-span-full md:col-span-6">
                            <div
                                data-anim="split-text delay-1"
                                className="max-w-[32ch] text-20 sm:text-24 leading-130 -tracking-1 font-medium"
                            >
                                <span className="inline-block w-[4ch]" />
                                {home7.about.text}
                            </div>
                        </div>

                        <div data-anim-container className="col-span-full md:col-span-6">
                            <h2
                                data-anim="slide-up delay-1"
                                className="text-16 md:text-20 lg:text-24 leading-130 -tracking-1 font-medium"
                            >
                                {home7.about.experienceTitle}
                            </h2>

                            <div className="mt-6 lg:mt-10">
                                {home7.experience.map((item, index) => (
                                    <div
                                        key={item.company}
                                        data-anim={`slide-up delay-${index + 1}`}
                                        className="flex justify-between sm:items-center lg:text-18 leading-100 first:border-t border-b border-line-1 py-6 sm:py-7"
                                    >
                                        <div className="flex max-sm:flex-col gap-y-2 gap-x-8">
                                            <div className="font-medium">{item.company}</div>

                                            <div className="font-medium text-content-1">
                                                {item.role}
                                            </div>
                                        </div>

                                        <div className="text-14 sm:text-16 font-medium">
                                            {item.year}
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            <ImageSection data={home7.image} />

            <section className="pt-section-lg pb-section-md">
                <div data-anim-container className="container">
                    <h2
                        data-anim="split-text delay-1"
                        className="sm:text-center text-16 sm:text-20 leading-130 font-medium"
                    >
                        {home7.testimonial.title[0]}
                        <br />
                        {home7.testimonial.title[1]}
                    </h2>

                    <div
                        data-anim="slide-up delay-1"
                        className="size-1 sm:size-1.5 rounded-full bg-surface-3 mt-6 lg:mt-10 sm:mx-auto"
                    />

                    <div className="sm:text-center mt-8 sm:mt-12 lg:mt-20">
                        <p
                            data-anim="split-text delay-2"
                            className="max-w-[30ch] text-28 md:text-40 xl:text-60 leading-120 sm:leading-110 -tracking-2 font-medium text-title-1 sm:mx-auto"
                        >
                            <span className="hidden max-sm:inline-block w-[3.5ch] lg:w-[4ch]" />
                            {home7.testimonial.text}
                        </p>

                        <div
                            data-anim="split-text delay-5"
                            className="text-16 sm:text-18 leading-100 font-medium mt-8 lg:mt-15"
                        >
                            {home7.testimonial.author}
                        </div>
                    </div>
                </div>
            </section>

            <section className="pt-section-md pb-section-md">
                <div className="container">
                    <div className="grid-main">
                        <div className="col-span-full md:col-[7/-1]">
                            <h2 data-anim="slide-up delay-1" className="text-24 font-medium">
                                {home7.capabilities.title}
                            </h2>
                        </div>
                    </div>

                    <div className="space-y-20 md:space-y-40 lg:space-y-50 pt-section-inner-lg">
                        {servicesPersonal.map((service, index) => (
                            <div key={service.title} data-anim-container className="grid-main">
                                <div className="col-span-full md:col-span-6">
                                    <div
                                        data-anim="slide-up"
                                        className="text-16 md:text-24 leading-100 font-medium"
                                    >
                                        {String(index + 1).padStart(2, '0')}.
                                    </div>
                                </div>

                                <div className="col-span-full md:col-span-6">
                                    <h3
                                        data-anim="split-text"
                                        className="text-40 lg:text-60 font-medium max-md:mt-6"
                                    >
                                        {service.title}
                                    </h3>

                                    <p
                                        data-anim="split-text delay-1"
                                        className="max-w-[36ch] mt-5 md:mt-8"
                                    >
                                        {service.text}
                                    </p>

                                    <div
                                        data-anim="split-text delay-2"
                                        className="text-10 md:text-12 leading-100 font-medium uppercase text-content-1 mt-8 md:mt-10 xl:mt-15"
                                    >
                                        {home7.capabilities.label}
                                    </div>

                                    <div
                                        data-anim="split-text delay-3"
                                        className="flex flex-col gap-4 mt-5 md:mt-6 lg:mt-8"
                                    >
                                        {service.tags.map((tag) => (
                                            <div
                                                key={tag}
                                                className="text-14 md:text-15 font-medium leading-100"
                                            >
                                                {tag}
                                            </div>
                                        ))}
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            <section className="pt-section-md pb-section-lg">
                <div className="container">
                    <div className="grid-main">
                        <div className="col-span-full md:col-[7/-1]">
                            <h2 className="text-24 leading-120 font-medium">
                                {home7.process.title[0]}
                                <br />
                                {home7.process.title[1]}
                            </h2>
                        </div>
                    </div>

                    <div className="pt-section-inner-lg">
                        <div data-anim="line" className="h-px w-full bg-line-1" />

                        {home7.process.items.map((item) => (
                            <div key={item.title} data-anim-container>
                                <div className="grid-main py-8 sm:py-10">
                                    <div className="col-span-full md:col-span-6">
                                        <h3
                                            data-anim="split-text"
                                            className="text-28 md:text-32 font-medium"
                                        >
                                            {item.title}
                                        </h3>
                                    </div>

                                    <div className="col-span-full md:col-span-6">
                                        <p
                                            data-anim="split-text delay-1"
                                            className="max-w-[36ch] lg:text-18 max-sm:mt-4"
                                        >
                                            {item.text}
                                        </p>
                                    </div>
                                </div>

                                <div data-anim="line" className="h-px w-full bg-line-1" />
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            <div className="size-1.5 rounded-full bg-surface-3 mx-auto" />
        </PageLayout>
    );
}
