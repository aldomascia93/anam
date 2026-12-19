import type { Metadata } from 'next';

import { Marquee, PageHero, Parallax, SingleQuote } from '@/components/blocks';
import { PageLayout } from '@/components/layouts/PageLayout';
import { CTA2, ServiceBigSingle, StepsSection, WeeklySchedule } from '@/components/sections';
import { Image, Subtitle } from '@/components/ui';
import { general } from '@/data/general';
import { servicesPage } from '@/data/services';
import { servicesPageCopy } from '@/data/servicesPage';
import { routes } from '@/lib/routes';
import { ogDefaults } from '@/lib/seo';
import { siteUrl } from '@/lib/site';

export const metadata: Metadata = {
    title: 'Formazione',
    description: servicesPageCopy.hero.text,
    alternates: { canonical: siteUrl(`${routes.services}/`) },
    openGraph: {
        ...ogDefaults,
        title: `Formazione — ${general.fullName}`,
        description: servicesPageCopy.hero.text,
        url: siteUrl(routes.services),
    },
};

/** Pagina "Formazione": percorsi, calendario e cammino verso la compagnia. */
export default function ServicesPage() {
    return (
        <PageLayout>
            <PageHero variant="center" className="pb-20" data={servicesPageCopy.hero}>
                <Marquee
                    className="pt-[25vh] lg:pt-60 pb-10 lg:pb-20"
                    variant="md"
                    delimeter="dot"
                    text={servicesPageCopy.marquee}
                />

                <Parallax factor={0.4} className="overflow-clip relative aspect-2/3 md:aspect-16/9">
                    <Image
                        src="misc/1.webp"
                        alt="Danzatori in sala (immagine segnaposto)"
                        sizes="100vw"
                        className="size-full object-cover"
                    />
                </Parallax>
            </PageHero>

            <div className="bg-dark-2">
                {servicesPage.map((service, index) => (
                    <ServiceBigSingle
                        key={service.title}
                        className="bg-section-1"
                        index={index + 1}
                        data={service}
                    />
                ))}
            </div>

            <WeeklySchedule
                title={servicesPageCopy.schedule.title}
                subtitle={servicesPageCopy.schedule.subtitle}
                text={servicesPageCopy.schedule.text}
            />

            <section className="overflow-hidden relative pt-section-md pb-section-md bg-section-1">
                <div className="container">
                    <StepsSection />
                </div>
            </section>

            <section className="pb-section-lg">
                <div data-anim-container className="container">
                    <div className="pb-section-md">
                        <div data-anim="line delay-1" className="h-px w-full" />
                    </div>

                    <div className="grid-main">
                        <div className="col-span-full lg:col-span-3">
                            <Subtitle data-anim="slide-up delay-1">
                                {servicesPageCopy.values.subtitle}
                            </Subtitle>
                        </div>

                        <div className="col-span-full lg:col-span-8">
                            <div
                                data-anim="slide-up delay-1"
                                className="text-16 leading-100 -tracking-2 font-semibold text-body-1 mt-3 lg:mt-0"
                            >
                                {servicesPageCopy.values.intro}
                            </div>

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

            <CTA2 isVideoBg className="pt-section-md pb-section-md" />
        </PageLayout>
    );
}
