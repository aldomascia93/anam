import type { Metadata } from 'next';

import { PageHero, PortfolioCard } from '@/components/blocks';
import { PageLayout } from '@/components/layouts/PageLayout';
import { general } from '@/data/general';
import { projectsAsymetricGrid } from '@/data/projects';
import { projectsPages } from '@/data/projectsPages';
import { routes } from '@/lib/routes';
import { siteUrl } from '@/lib/site';

export const metadata: Metadata = {
    title: { absolute: general.name },
    description: projectsPages.asymmetric.text,
    alternates: { canonical: siteUrl(`${routes.projectsGridAsymmetric}/`) },
    openGraph: {
        title: general.name,
        description: projectsPages.asymmetric.text,
        url: siteUrl(routes.projectsGridAsymmetric),
    },
};

/** Port of `plinth-html/src/pages/projects-grid-asymmetric.astro`. */
export default function ProjectsGridAsymmetricPage() {
    return (
        <PageLayout headerProps={{ hasThemeSwitcher: true }} showCta>
            <PageHero
                variant="center"
                className="pb-section-lg"
                textClass="max-w-[14ch]"
                data={projectsPages.asymmetric}
            >
                <div className="container">
                    <div className="grid-main max-lg:gap-8 pt-section-xl">
                        {projectsAsymetricGrid.map((project) => (
                            <div key={project.title} className={project.grid}>
                                <PortfolioCard data={project} titleTag="h2" />
                            </div>
                        ))}
                    </div>
                </div>
            </PageHero>
        </PageLayout>
    );
}
