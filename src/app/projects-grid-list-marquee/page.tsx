import type { Metadata } from 'next';

import { PageHero, PortfolioFull2 } from '@/components/blocks';
import { PageLayout } from '@/components/layouts/PageLayout';
import { general } from '@/data/general';
import { projectsScroll1 } from '@/data/projects';
import { projectsPages } from '@/data/projectsPages';
import { routes } from '@/lib/routes';
import { siteUrl } from '@/lib/site';

export const metadata: Metadata = {
    title: { absolute: general.name },
    description: projectsPages.marquee.text,
    alternates: { canonical: siteUrl(`${routes.projectsGridListMarquee}/`) },
    openGraph: {
        title: general.name,
        description: projectsPages.marquee.text,
        url: siteUrl(routes.projectsGridListMarquee),
    },
};

/** Port of `plinth-html/src/pages/projects-grid-list-marquee.astro`. */
export default function ProjectsGridListMarqueePage() {
    return (
        <PageLayout headerProps={{ hasThemeSwitcher: true }} showCta>
            <PageHero
                className="pb-section-lg"
                variant="center"
                titleClass="max-w-[12ch]"
                textClass="max-w-[14ch]"
                data={projectsPages.marquee}
            >
                <div className="space-y-25 md:space-y-45 mt-20 lg:mt-30">
                    {projectsScroll1.slice(0, 3).map((project) => (
                        <PortfolioFull2 key={project.title} data={project} />
                    ))}
                </div>
            </PageHero>
        </PageLayout>
    );
}
