import type { Metadata } from 'next';

import { ImageCardTeam, PageHero } from '@/components/blocks';
import { PageLayout } from '@/components/layouts/PageLayout';
import { CTA2, FaqInner, ImageSection } from '@/components/sections';
import { Button, Subtitle } from '@/components/ui';
import { team } from '@/data/team';
import { teamPage } from '@/data/teamPage';
import { general } from '@/data/general';
import { routes } from '@/lib/routes';
import { ogDefaults } from '@/lib/seo';
import { siteUrl } from '@/lib/site';

export const metadata: Metadata = {
    title: 'Compagnia',
    description: teamPage.hero.text,
    alternates: { canonical: siteUrl(`${routes.team}/`) },
    openGraph: {
        ...ogDefaults,
        title: `Compagnia — ${general.fullName}`,
        description: teamPage.hero.text,
        url: siteUrl(routes.team),
    },
};

/** Pagina "Compagnia": direzione artistica, danzatori e ANAM II. */
export default function TeamPage() {
    return (
        <PageLayout>
            <PageHero data={teamPage.hero}>
                <div className="container">
                    <div className="grid-main gap-1 pt-section-inner-lg lg:pt-40">
                        {team.map((member, index) => (
                            <div key={`${member.name}-${index}`} className={member.grid}>
                                <ImageCardTeam {...member} />
                            </div>
                        ))}
                    </div>
                </div>
            </PageHero>

            <section className="pt-section-lg pb-section-md">
                <div data-anim-container className="container">
                    <div className="grid-main">
                        <div className="col-span-full lg:col-span-3">
                            <Subtitle data-anim="slide-up delay-1">{teamPage.bios.subtitle}</Subtitle>
                        </div>

                        <div className="col-span-full lg:col-span-9">
                            <h2
                                data-anim="slide-up delay-1"
                                className="max-w-[18ch] text-40 md:text-60 lg:text-80 max-lg:mt-6"
                            >
                                {teamPage.bios.title}
                            </h2>

                            <ul className="mt-10 lg:mt-15">
                                {team.map((member, index) => (
                                    <li
                                        key={`${member.name}-${index}`}
                                        data-anim={`slide-up delay-${Math.min(index + 1, 6)}`}
                                        className="border-b first:border-t border-line-1 py-6 md:py-10"
                                    >
                                        <h3 className="text-20 md:text-24 leading-120 -tracking-2 font-medium">
                                            {member.name}
                                        </h3>

                                        <p className="text-12 md:text-14 leading-100 uppercase tracking-2 font-medium text-content-1 mt-3">
                                            {member.position}
                                        </p>

                                        <p className="max-w-[56ch] mt-5">{member.bio}</p>

                                        {member.instagram ? (
                                            <a
                                                href={member.instagram.url}
                                                target="_blank"
                                                rel="noopener noreferrer"
                                                className="inline-block py-2 mt-3 text-14 font-medium underline underline-offset-4"
                                            >
                                                {teamPage.instagramLabel} {member.instagram.handle}
                                            </a>
                                        ) : null}
                                    </li>
                                ))}
                            </ul>
                        </div>
                    </div>
                </div>
            </section>

            <section className="pb-section-lg">
                <div data-anim-container className="container">
                    <div className="grid-main">
                        <div className="col-span-full lg:col-span-3">
                            <Subtitle data-anim="slide-up delay-1">{teamPage.anam2.subtitle}</Subtitle>
                        </div>

                        <div className="col-span-full lg:col-span-9">
                            <h2
                                data-anim="slide-up delay-1"
                                className="max-w-[18ch] text-40 md:text-60 lg:text-80 max-lg:mt-6"
                            >
                                {teamPage.anam2.title}
                            </h2>

                            <p data-anim="slide-up delay-2" className="max-w-[48ch] mt-6">
                                {teamPage.anam2.text}
                            </p>

                            <div data-anim="slide-up delay-3" className="mt-8 lg:mt-10">
                                <Button
                                    href={teamPage.anam2.button.href}
                                    className="-sm -outline -button-type-1"
                                >
                                    {teamPage.anam2.button.label}
                                </Button>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            <ImageSection data={teamPage.image} />

            <FaqInner className="pt-section-lg pb-section-lg" />

            <CTA2 isVideoBg className="pt-section-md pb-section-md" />
        </PageLayout>
    );
}
