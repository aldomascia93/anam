import type { Metadata } from 'next';

import { ImageCardTeam, PageHero } from '@/components/blocks';
import { PageLayout } from '@/components/layouts/PageLayout';
import { CTA2, FaqInner, ImageSection } from '@/components/sections';
import { team } from '@/data/team';
import { teamPage } from '@/data/teamPage';
import { general } from '@/data/general';
import { routes } from '@/lib/routes';
import { siteUrl } from '@/lib/site';

export const metadata: Metadata = {
    title: 'Insegnanti',
    description: teamPage.hero.text,
    alternates: { canonical: siteUrl(`${routes.team}/`) },
    openGraph: {
        title: `Insegnanti — ${general.name}`,
        description: teamPage.hero.text,
        url: siteUrl(routes.team),
    },
};

/** Port of `plinth-html/src/pages/team.astro`. */
export default function TeamPage() {
    return (
        <PageLayout>
            <PageHero data={teamPage.hero}>
                <div className="container">
                    <div className="grid-main gap-1 pt-section-inner-lg lg:pt-40">
                        {team.map((member) => (
                            <div key={member.name} className={member.grid}>
                                <ImageCardTeam {...member} />
                            </div>
                        ))}
                    </div>
                </div>
            </PageHero>

            <ImageSection data={teamPage.image} />

            <FaqInner className="pt-section-lg pb-section-lg" />

            <CTA2 isVideoBg className="pt-section-md pb-section-md" />
        </PageLayout>
    );
}
