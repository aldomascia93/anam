import type { Metadata } from 'next';

import { PageHero } from '@/components/blocks';
import { PageLayout } from '@/components/layouts/PageLayout';
import { PortfolioScroll2 } from '@/components/sections';
import { general } from '@/data/general';
import { projectsPages } from '@/data/projectsPages';
import { projectsScroll2 } from '@/data/projects';
import { routes } from '@/lib/routes';
import { siteUrl } from '@/lib/site';

export const metadata: Metadata = {
    title: { absolute: general.name },
    description: projectsPages.sequence.text,
    alternates: { canonical: siteUrl(`${routes.projectsSequence}/`) },
    openGraph: {
        title: general.name,
        description: projectsPages.sequence.text,
        url: siteUrl(routes.projectsSequence),
    },
};

/** Port of `plinth-html/src/pages/projects-sequence.astro`. */
export default function ProjectsSequencePage() {
    return (
        <PageLayout mainClassName="bg-section-1" headerProps={{ hasThemeSwitcher: true }}>
            <PageHero
                variant="center"
                className="pb-20 md:pb-40 lg:pb-80"
                textClass="max-w-[14ch]"
                data={projectsPages.sequence}
            />

            <PortfolioScroll2 items={projectsScroll2} titleTag="h2" />
        </PageLayout>
    );
}
