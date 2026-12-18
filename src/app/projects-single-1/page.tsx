import type { Metadata } from 'next';

import { ProjectsNav } from '@/components/blocks';
import { PageLayout } from '@/components/layouts/PageLayout';
import { PortfolioHero1, ImageSection } from '@/components/sections';
import { Image, Subtitle, Video } from '@/components/ui';
import { general } from '@/data/general';
import { projectsScroll1 } from '@/data/projects';
import { projectSingleLabels, projectsSingleCopy } from '@/data/projectsSingle';
import { routes } from '@/lib/routes';
import { siteUrl } from '@/lib/site';

const project = projectsScroll1[0];
const copy = projectsSingleCopy.one;
const nextProject = projectsScroll1[2];

const asset = (file: string) => `${copy.assets.base}${file}`;

export const metadata: Metadata = {
    title: { absolute: general.name },
    description: project.text,
    alternates: { canonical: siteUrl(`${routes.projectsSingle1}/`) },
    openGraph: {
        title: general.name,
        description: project.text,
        url: siteUrl(routes.projectsSingle1),
    },
};

/** Port of `plinth-html/src/pages/projects-single-1.astro`. */
export default function ProjectsSingle1Page() {
    return (
        <PageLayout
            mainClassName="bg-white dark:bg-dark-2"
            headerProps={{ hasThemeSwitcher: true }}
            footer={null}
        >
            <PortfolioHero1
                project={project}
                timeline={copy.timeline}
                labels={projectSingleLabels}
            />

            <div className="grid gap-y-18 sm:gap-y-20 lg:gap-y-40 pt-section-lg">
                <section>
                    <div data-anim-container className="container">
                        <div className="grid-main gap-y-10">
                            <div className="col-span-full md:col-span-3 max-md:order-2">
                                <div
                                    data-anim="split-text delay-1"
                                    className="text-10 md:text-12 leading-130 tracking-2 font-medium uppercase text-content-1"
                                >
                                    {projectSingleLabels.overview[0]}
                                    <br />
                                    {projectSingleLabels.overview[1]}
                                </div>

                                <div
                                    data-anim="split-text delay-1"
                                    className="space-y-2 mt-8 md:mt-10"
                                >
                                    {project.tags.map((tag) => (
                                        <div key={tag} className="text-14 leading-100 font-medium">
                                            {tag}
                                        </div>
                                    ))}
                                </div>
                            </div>

                            <div className="col-span-full md:col-span-9 xl:col-span-6">
                                <h2
                                    data-anim="split-text delay-1"
                                    className="text-40 sm:text-48 md:text-60 font-medium leading-110"
                                >
                                    {copy.overviewTitle}
                                </h2>

                                <p
                                    data-anim="split-text delay-3"
                                    className="text-16 md:text-24 leading-160 mt-8 md:mt-15"
                                >
                                    {copy.overviewText[0]}
                                    <br />
                                    <br />
                                    {copy.overviewText[1]}
                                </p>
                            </div>
                        </div>
                    </div>
                </section>

                <div className="container">
                    <div className="grid-main gap-1">
                        {['col-span-full md:col-[2/span_5]', 'col-span-full md:col-[7/span_5]'].map(
                            (placement, index) => (
                                <div key={placement} className={placement}>
                                    <div className="overflow-clip relative aspect-4/5 rounded-24">
                                        <Image
                                            src={asset(copy.assets.grid1[index] ?? '')}
                                            alt={project.alt}
                                            sizes="(min-width: 768px) 42vw, 100vw"
                                            className="size-full object-cover"
                                        />
                                    </div>
                                </div>
                            ),
                        )}
                    </div>
                </div>

                <ImageSection data={{ src: asset(copy.assets.wide), alt: project.alt }} />

                <section>
                    <div data-anim-container className="container">
                        <div className="grid-main">
                            <div className="col-span-full md:col-[3/span_8] xl:col-[4/span_6]">
                                <Subtitle data-anim="fade delay-1" className="mb-6 md:mb-8">
                                    {projectSingleLabels.solution}
                                </Subtitle>

                                <h2
                                    data-anim="split-text delay-1"
                                    className="text-28 md:text-48 font-medium leading-110"
                                >
                                    {copy.solution}
                                </h2>
                            </div>
                        </div>
                    </div>
                </section>

                <div className="grid grid-cols-1 gap-y-1 px-2">
                    <div className="grid md:grid-cols-2 gap-1">
                        {copy.assets.grid2.slice(0, 2).map((file) => (
                            <div key={file}>
                                <div className="overflow-clip relative aspect-1/1 rounded-32">
                                    <Image
                                        src={asset(file)}
                                        alt={project.alt}
                                        sizes="(min-width: 768px) 50vw, 100vw"
                                        className="size-full object-cover"
                                    />
                                </div>
                            </div>
                        ))}
                    </div>

                    <div className="overflow-clip relative w-full aspect-1/1 md:aspect-16/9 rounded-32">
                        <Video
                            src={copy.assets.video}
                            autoPlay
                            muted
                            playsInline
                            loop
                            className="size-full object-cover"
                        />
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-1">
                        {copy.assets.grid2.slice(2, 4).map((file) => (
                            <div key={file}>
                                <div className="overflow-clip relative aspect-1/1 rounded-24">
                                    <Image
                                        src={asset(file)}
                                        alt={project.alt}
                                        sizes="(min-width: 768px) 50vw, 100vw"
                                        className="size-full object-cover"
                                    />
                                </div>
                            </div>
                        ))}
                    </div>
                </div>

                <section>
                    <div data-anim-container className="container">
                        <div className="grid-main">
                            <div className="col-span-full">
                                <div className="text-center">
                                    <p
                                        data-anim="split-text delay-1"
                                        className="max-w-[26ch] text-28 md:text-40 xl:text-60 leading-120 sm:leading-105 -tracking-2 font-medium text-title-1 sm:mx-auto"
                                    >
                                        {copy.quote.text}
                                    </p>

                                    <div
                                        data-anim="split-text delay-4"
                                        className="space-y-2 md:space-y-3 leading-100 mt-8 md:mt-10 lg:mt-20"
                                    >
                                        <div className="text-16 md:text-20 font-medium">
                                            {copy.quote.author}
                                        </div>

                                        <div className="text-12 md:text-14 trackinng-2 uppercase font-medium text-content-1">
                                            {copy.quote.role}
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </section>
            </div>

            <ProjectsNav
                href={nextProject.url}
                img={nextProject.img.portrait}
                alt={nextProject.alt}
                title={projectSingleLabels.nextProject}
            />
        </PageLayout>
    );
}
