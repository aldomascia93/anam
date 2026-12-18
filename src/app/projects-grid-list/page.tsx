import type { Metadata } from 'next';
import type { Route } from 'next';
import Link from 'next/link';

import { HoverCharsMask, ImagePreviewArea, PageHero } from '@/components/blocks';
import { PageLayout } from '@/components/layouts/PageLayout';
import { Image } from '@/components/ui';
import { general } from '@/data/general';
import { projects1 } from '@/data/projects';
import { projectsPages } from '@/data/projectsPages';
import { routes } from '@/lib/routes';
import { siteUrl } from '@/lib/site';

export const metadata: Metadata = {
    title: { absolute: general.name },
    description: projectsPages.list.text,
    alternates: { canonical: siteUrl(`${routes.projectsGridList}/`) },
    openGraph: {
        title: general.name,
        description: projectsPages.list.text,
        url: siteUrl(routes.projectsGridList),
    },
};

/** Port of `plinth-html/src/pages/projects-grid-list.astro`. */
export default function ProjectsGridListPage() {
    return (
        <PageLayout headerProps={{ hasThemeSwitcher: true }} showCta>
            <PageHero
                variant="center"
                className="pb-section-xl"
                textClass="max-w-[14ch]"
                data={projectsPages.list}
            >
                <div className="container">
                    <ImagePreviewArea className="grid-main gap-y-15 lg:gap-y-0 lg:*:first:pt-0 lg:*:last:pb-0 pt-15 md:pt-30 lg:pt-60">
                        {projects1.map((project) => (
                            <div
                                key={project.title}
                                className="col-span-full sm:col-span-6 lg:col-span-full relative z-0 lg:py-20"
                                data-image={project.img.portrait}
                                data-hover-tr
                            >
                                <Link
                                    href={project.url as Route}
                                    className="absolute inset-0 z-1"
                                    aria-label={`View project: ${project.title}`}
                                />

                                <div className="flex justify-between items-center">
                                    <div className="size-1.5 bg-surface-3 rounded-full" />

                                    <h2 className="text-40 sm:text-40 lg:text-100 -tracking-3 font-medium">
                                        <HoverCharsMask
                                            text={project.title}
                                            variant="md"
                                            hoverTrigger="[data-hover-tr]"
                                        />
                                    </h2>

                                    <div className="size-1.5 bg-surface-3 rounded-full" />
                                </div>

                                <div className="lg:hidden relative overflow-clip w-full aspect-3/4 rounded-20 md:rounded-24 my-6">
                                    <Image
                                        src={project.img.portrait}
                                        alt={project.alt}
                                        sizes="(min-width: 640px) 50vw, 100vw"
                                        className="size-full object-cover"
                                    />
                                </div>

                                <div className="hidden lg:block h-px w-full bg-line-1 mt-5 lg:mt-10" />

                                <div className="flex flex-wrap justify-center gap-2 md:gap-3 max-w-[260px] mt-5 lg:mt-10 mx-auto">
                                    {project.tags?.slice(0, 3).map((tag) => (
                                        <div
                                            key={tag}
                                            className="text-12 md:text-14 lg:text-16 leading-100 font-medium text-body-1"
                                        >
                                            {tag}
                                        </div>
                                    ))}
                                </div>
                            </div>
                        ))}
                    </ImagePreviewArea>
                </div>
            </PageHero>
        </PageLayout>
    );
}
