import type { Metadata } from 'next';

import { PageHero, PortfolioCard2 } from '@/components/blocks';
import { PageLayout } from '@/components/layouts/PageLayout';
import { general } from '@/data/general';
import { projects4 } from '@/data/projects';
import { projectsPages } from '@/data/projectsPages';
import { routes } from '@/lib/routes';
import { siteUrl } from '@/lib/site';

export const metadata: Metadata = {
    title: { absolute: general.name },
    description: projectsPages.cols2.text,
    alternates: { canonical: siteUrl(`${routes.projectsGridCols2}/`) },
    openGraph: {
        title: general.name,
        description: projectsPages.cols2.text,
        url: siteUrl(routes.projectsGridCols2),
    },
};

/** Port of `plinth-html/src/pages/projects-grid-cols-2.astro`. */
export default function ProjectsGridCols2Page() {
    return (
        <PageLayout headerProps={{ hasThemeSwitcher: true }} showCta>
            <PageHero variant="center" textClass="max-w-[14ch]" data={projectsPages.cols2}>
                <section className="pt-section-lg pb-section-lg">
                    <div className="container">
                        <div className="dark grid-main gap-1">
                            {projects4.map((project, index) => (
                                <div
                                    key={project.title}
                                    className="col-span-full md:col-span-6"
                                >
                                    <PortfolioCard2
                                        data={project}
                                        className="aspect-2/3 lg:aspect-10/11"
                                        data-anim={`slide-up delay-${index + 3}`}
                                        titleTag="h2"
                                    />
                                </div>
                            ))}
                        </div>
                    </div>
                </section>
            </PageHero>
        </PageLayout>
    );
}
