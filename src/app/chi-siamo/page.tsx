import type { Metadata } from 'next';

import {
    ClientCard,
    ImageCardTeam,
    MarqueeLayout,
    PageHero,
    Parallax,
    StatCounter,
} from '@/components/blocks';
import { PageLayout } from '@/components/layouts/PageLayout';
import { SectionShift } from '@/components/sections';
import { Button, Image, Plus, Subtitle } from '@/components/ui';
import { about } from '@/data/about';
import { clients } from '@/data/clients';
import { general } from '@/data/general';
import { team } from '@/data/team';
import { routes } from '@/lib/routes';
import { siteUrl } from '@/lib/site';

export const metadata: Metadata = {
    title: 'Chi siamo',
    description: about.hero.text,
    alternates: { canonical: siteUrl(`${routes.aboutUs}/`) },
    openGraph: {
        title: `Chi siamo — ${general.name}`,
        description: about.hero.text,
        url: siteUrl(routes.aboutUs),
    },
};

const awardRows = about.awards.items.slice(0, 7);

/** Port of `plinth-html/src/pages/about-us.astro`. */
export default function AboutUsPage() {
    return (
        <PageLayout headerProps={{ hasThemeSwitcher: true }} showCta>
            <PageHero variant="center" className="pb-20" data={about.hero}>
                <div className="grid-main-full gap-y-8 mt-15 sm:mt-20 xl:mt-45">
                    <div className="col-span-6 md:col-[container-start/span_4] lg:col-[container-start/span_3] pr-1 pl-5">
                        <div
                            data-anim="img-center delay-1"
                            className="overflow-clip relative w-full aspect-2/3 rounded-16 md:rounded-24"
                        >
                            <Parallax className="relative size-full" factor={0.2}>
                                <Image
                                    src={about.hero.images.first.src}
                                    alt={about.hero.images.first.alt}
                                    sizes="(min-width: 1024px) 25vw, (min-width: 768px) 33vw, 50vw"
                                    className="size-full object-cover"
                                    loading="eager"
                                />
                            </Parallax>
                        </div>
                    </div>

                    <div className="col-[7/screen-end] md:col-[8/screen-end] lg:col-[8/screen-end] max-md:pr-5 pl-1 lg:pl-2.5">
                        <div
                            data-anim="img-center delay-1"
                            className="overflow-clip relative w-full aspect-2/3 lg:aspect-3/4 max-md:rounded-16 md:rounded-l-[24px]"
                        >
                            <Parallax className="relative size-full" factor={0.3}>
                                <Image
                                    src={about.hero.images.second.src}
                                    alt={about.hero.images.second.alt}
                                    sizes="(min-width: 1024px) 50vw, 100vw"
                                    className="size-full object-cover"
                                    loading="eager"
                                />
                            </Parallax>
                        </div>
                    </div>
                </div>
            </PageHero>

            <section className="pt-section-md pb-section-lg">
                <div className="container">
                    <div data-anim-container className="grid-main gap-y-12">
                        <div data-anim="slide-up delay-3" className="col-span-full lg:col-span-3">
                            <StatCounter items={about.stats} />
                        </div>

                        <div className="col-span-full lg:col-[7/-1]">
                            <div>
                                <div
                                    data-anim="slide-up"
                                    className="text-12 leading-100 tracking-2 uppercase font-semibold text-content-1 mb-6 md:mb-12 lg:mb-20"
                                >
                                    {general.nameFancy}
                                </div>

                                <h2
                                    data-anim="split-text delay-1"
                                    className="max-w-[19ch] text-32 md:text-48 lg:text-60"
                                >
                                    {about.studio.title}
                                </h2>

                                <p
                                    data-anim="split-text delay-5"
                                    className="max-w-[50ch] xl:text-18 mt-6 md:mt-10 lg:mt-18"
                                >
                                    {about.studio.text}
                                </p>

                                <div data-anim="slide-up delay-8" className="mt-8 md:mt-12 lg:mt-18">
                                    <Plus size="xs" line="sm" color="text-content-base" />
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            <div>
                <MarqueeLayout data-speed="60" wrapperClass="flex items-center gap-x-1">
                    {clients.map((client, index) => (
                        <div key={`${client.img}-${index}`} className="w-[220px] md:w-[400px]">
                            <ClientCard
                                index={index + 1}
                                {...client}
                                className="aspect-5/3 bg-card-2"
                            />
                        </div>
                    ))}
                </MarqueeLayout>

                <MarqueeLayout
                    data-speed="60"
                    data-direction="right"
                    className="pt-1"
                    wrapperClass="flex items-center gap-x-1"
                >
                    {clients.map((client, index) => (
                        <div key={`${client.img}-${index}`} className="w-[220px] md:w-[400px]">
                            <ClientCard
                                index={index + 1}
                                {...client}
                                className="aspect-5/3 bg-card-2"
                            />
                        </div>
                    ))}
                </MarqueeLayout>
            </div>

            <section className="pt-section-xl pb-section-md">
                <div className="container">
                    <div className="grid-main">
                        <div className="col-span-full lg:col-span-3">
                            <Subtitle>{about.team.subtitle}</Subtitle>
                        </div>

                        <div className="col-span-full lg:col-span-8">
                            <h2 className="text-40 md:text-60 lg:text-80 xl:text-120 max-lg:mt-6">
                                {about.team.title}
                            </h2>

                            <p className="max-w-[22ch] mt-4 lg:mt-5">{about.team.text}</p>

                            <Button className="-sm -outline -button-type-1 mt-6 md:mt-10">
                                {about.team.button}
                            </Button>
                        </div>
                    </div>

                    <div className="grid-main gap-1 pt-section-inner-md">
                        {team.map((member) => (
                            <div key={member.name} className={member.grid}>
                                <ImageCardTeam {...member} />
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            <SectionShift
                data-anim-container
                className="pt-section-sm pb-section-lg bg-section-1"
            >
                <div className="container">
                    <div className="grid-main">
                        <div className="col-span-full lg:col-span-3">
                            <Subtitle className="lg:pt-4 max-lg:mb-6">
                                {about.awards.subtitle}
                            </Subtitle>
                        </div>

                        <div className="col-span-full lg:col-span-9">
                            <div data-anim="slide-up delay-1" className="relative inline-flex flex-col">
                                <h2 className="text-60 sm:text-72 md:text-80 lg:text-100 xl:text-120">
                                    {about.awards.title}
                                </h2>

                                <div className="text-14 sm:text-24 leading-100 -tracking-1 font-medium text-content-1 sm:mt-2">
                                    {about.awards.years}
                                </div>

                                <div className="absolute top-4 left-full">
                                    <div className="text-16 sm:text-20 md:text-32 leading-85 -tracking-2 font-semibold text-content-1">
                                        {about.awards.count}
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>

                    <div className="pt-section-inner-sm">
                        {awardRows.map((award, index) => (
                            <div
                                key={`${award.year}-${award.project}`}
                                data-anim={`slide-up delay-${index + 2}`}
                                className="grid-main border-b first:border-t border-line-1 py-5 md:py-7"
                            >
                                <div className="col-span-6 md:col-span-3 max-md:order-3">
                                    <div className="leading-100 text-content-1 max-md:mt-1">
                                        {award.year}
                                    </div>
                                </div>

                                <div className="col-span-6 max-md:order-1 max-md:row-span-2">
                                    <div className="flex max-md:flex-col flex-wrap gap-1 sm:gap-2">
                                        <div className="leading-100 font-medium">
                                            {award.organization}
                                        </div>

                                        <div className="leading-100 text-content-1">
                                            {award.award}
                                        </div>
                                    </div>
                                </div>

                                <div className="col-span-6 md:col-[span_2/-1] max-md:order-2">
                                    <div className="flex md:justify-end leading-100 font-medium">
                                        {award.project}
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </SectionShift>
        </PageLayout>
    );
}
