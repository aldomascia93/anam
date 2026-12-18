import type { Metadata } from 'next';

import {
    ContactForm1,
    HelpCta,
    ImagePreviewArea,
    Marquee,
    TestimonialFull,
} from '@/components/blocks';
import { PageLayout } from '@/components/layouts/PageLayout';
import {
    Hero6,
    PortfolioScrollSectionTest,
    PricingSection,
    SectionShift,
    ServicesLinks,
    StepsScrollSection2,
    VideoSection,
} from '@/components/sections';
import { Image, Subtitle } from '@/components/ui';
import { general } from '@/data/general';
import { home6 } from '@/data/home6';
import { projectsBase } from '@/data/projects';
import { steps2 } from '@/data/steps';
import { team } from '@/data/team';
import { routes } from '@/lib/routes';
import { siteUrl } from '@/lib/site';

export const metadata: Metadata = {
    title: { absolute: general.name },
    description: home6.process.heading,
    alternates: { canonical: siteUrl(`${routes.home6}/`) },
    openGraph: {
        title: general.name,
        description: home6.process.heading,
        url: siteUrl(routes.home6),
    },
};

const projects = projectsBase.slice(0, 4);

/** Port of `plinth-html/src/pages/home-6.astro`. */
export default function Home6Page() {
    const owner = team[0];

    return (
        <PageLayout
            mainClassName="bg-section-1 dark"
            headerProps={{ toggleOffset: 1600 }}
            footerProps={{ className: 'dark' }}
        >
            <Hero6 />

            <PortfolioScrollSectionTest data={projects} />

            <section className="overflow-hidden pt-section-lg pb-section-lg relative bg-section-1">
                <div className="container">
                    <div data-anim="slide-up delay-1" className="grid-main">
                        <div className="col-span-full not-only:lg:col-span-3">
                            <Subtitle>{home6.process.label}</Subtitle>
                        </div>

                        <div className="col-span-full sm:col-span-9">
                            <div className="mt-6 lg:mt-0">
                                <h2 className="max-w-[24ch] text-28 md:text-24 leading-120">
                                    {home6.process.heading}
                                </h2>
                            </div>
                        </div>
                    </div>

                    <StepsScrollSection2
                        data={steps2}
                        options={{ initialOffset: 100, stackOffset: 80, moveOffset: 140 }}
                        className="pt-25 xl:pt-30"
                    />
                </div>
            </section>

            <Marquee className="pt-section-sm pb-section-sm" />

            <SectionShift as="div">
                <ServicesLinks className="pt-section-md pb-section-md" />

                <section className="pt-section-md pb-section-lg">
                    <div data-anim-container className="container">
                        <TestimonialFull />
                    </div>
                </section>

                <div className="pt-10 lg:pt-15" />
            </SectionShift>

            <VideoSection
                img="misc/2.webp"
                title={
                    <>
                        A quick look at
                        <br className="hidden md:block" /> what we do best
                    </>
                }
            />

            <PricingSection className="pt-section-lg" />

            <section className="pt-section-sm pb-section-md">
                <div className="container">
                    <div className="grid-main">
                        <div className="col-span-full lg:col-span-3">
                            <Subtitle>{home6.values.label}</Subtitle>
                        </div>

                        <div className="col-span-full lg:col-span-9">
                            <div className="text-14 md:text-16 leading-100 font-medium text-body-1 mt-6 lg:mt-0">
                                {home6.values.caption}
                            </div>

                            <div className="mt-8 md:mt-10 lg:mt-15">
                                <div className="max-w-[24ch] text-20 md:text-24 lg:text-28 leading-120 -tracking-2 font-medium">
                                    <span className="inline-block w-[3ch] md:w-[4ch]" />
                                    {home6.values.quote}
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

                                        {/* The reference prints the name here too, not the position. */}
                                        <div className="text-12 leading-100 font-medium uppercase text-content-1 mt-2">
                                            {owner.name}
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            <section className="pt-section-md pb-section-md">
                <div className="container">
                    <div data-anim-container className="grid-main">
                        <div className="col-span-full lg:col-span-3">
                            <Subtitle data-anim="slide-up delay-1" className="xl:pt-4">
                                {home6.squad.label}
                            </Subtitle>
                        </div>

                        <div className="col-span-full lg:col-[4/-1]">
                            <h2
                                data-anim="slide-up delay-1"
                                className="text-40 lg:text-48 xl:text-120 leading-100 max-lg:mt-6"
                            >
                                {home6.squad.title}
                            </h2>

                            <p
                                data-anim="split-text delay-1"
                                className="max-w-[44ch] mt-5 md:mt-6 lg:mt-8"
                            >
                                {home6.squad.text}
                            </p>
                        </div>
                    </div>

                    <ImagePreviewArea
                        className="grid grid-cols-2 sm:grid-cols-1 max-sm:gap-y-7 gap-x-4 pt-section-inner-md"
                        data-image-preview-area
                        data-hover-class="is-active"
                        data-dim-class="is-inactive"
                        data-anim-container
                    >
                        {team.slice(0, 6).map((member, index) => (
                            <div key={member.name} data-anim={`slide-up delay-${index + 1}`}>
                                <div
                                    className="grid-main items-center place-content-start gap-x-0 sm:gap-x-8 sm:border-b border-line-1 sm:py-8 transition-[scale,opacity] duration-600 ease-(--ease-power4-out) [&.is-inactive]:opacity-40"
                                    data-image={member.img.portrait}
                                >
                                    <div className="col-span-full sm:hidden">
                                        <div className="relative overflow-clip w-full aspect-3/4 rounded-16">
                                            <Image
                                                src={member.img.portrait}
                                                alt={member.alt}
                                                sizes="100vw"
                                                className="size-full object-cover"
                                            />
                                        </div>
                                    </div>

                                    <div className="col-span-full sm:col-span-3 hidden sm:block">
                                        <div className="size-1.5 rounded-full bg-surface-1" />
                                    </div>

                                    <div className="col-span-full sm:col-span-6">
                                        <div className="text-18 sm:text-24 leading-110 font-medium max-sm:mt-4">
                                            {member.name}
                                        </div>
                                    </div>

                                    <div className="col-span-full sm:col-span-3 sm:place-self-end">
                                        <div className="sm:text-right text-12 sm:text-16 leading-110 text-body-1 max-sm:mt-1">
                                            {member.position}
                                        </div>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </ImagePreviewArea>
                </div>
            </section>

            <section className="pt-section-lg pb-section-lg bg-surface-dark-1 dark">
                <div className="container">
                    <div data-anim-container className="grid-main gap-y-15">
                        <div className="col-span-full lg:col-span-6">
                            <h2 data-anim="split-text delay-1" className="text-48 md:text-60 lg:text-80">
                                {home6.connect.title[0]}
                                <br />
                                {home6.connect.title[1]}
                            </h2>

                            <p
                                data-anim="split-text delay-2"
                                className="max-w-[380px] text-14 sm:text-16 lg:text-20 mt-6 md:mt-10 lg:mt-12"
                            >
                                {home6.connect.text}
                            </p>

                            <HelpCta
                                data-anim="slide-up delay-4"
                                className="mt-8 sm:mt-12 lg:mt-20"
                                button={home6.connect.button}
                            />
                        </div>

                        <div className="col-span-full lg:col-span-6">
                            <ContactForm1 data-anim="slide-up delay-5" />
                        </div>
                    </div>
                </div>
            </section>
        </PageLayout>
    );
}
