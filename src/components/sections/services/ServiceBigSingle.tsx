import Link from 'next/link';
import type { Route } from 'next';

import { Accordion } from '@/components/blocks/Accordion';
import { Image } from '@/components/ui/Image';
import { projectsBase } from '@/data/projects';
import type { ServicePage } from '@/data/services';
import { cn } from '@/lib/cn';

import { SectionShift } from '../common/SectionShift';

export type ServiceBigSingleProps = {
    data: ServicePage;
    /** Reference numbering: the page passes `i + 1` and the block adds one more. */
    index?: number;
    className?: string;
};

/**
 * Numbered service section with a sticky image and a related-project list.
 * Port of `blocks/services/ServiceBigSingle.astro`.
 */
export function ServiceBigSingle({ data, index = 0, className }: ServiceBigSingleProps) {
    const relatedProjects = data.relatedProjects
        .map((projectIndex) => projectsBase[projectIndex])
        .filter((project): project is (typeof projectsBase)[number] => Boolean(project));

    return (
        <SectionShift className={cn(className)}>
            <div className="container pt-12 md:py-20 lg:py-25">
                <div data-anim-container className="grid-main gap-y-10">
                    <div className="col-span-full md:col-span-6 max-md:order-2">
                        <div
                            data-anim="slide-up"
                            className="flex items-center gap-1 md:gap-2 mb-3 sm:mb-5 lg:mb-10"
                        >
                            <span className="size-1 md:size-1.5 rounded-full bg-surface-3" />

                            <span className="text-12 md:text-15 font-medium">
                                {String(index + 1).padStart(2, '0')}
                            </span>
                        </div>

                        <h2
                            data-anim="split-text delay-1"
                            className="max-w-[20ch] text-32 sm:text-48 lg:text-60 xl:text-60 -tracking-3"
                        >
                            {data.title}
                        </h2>

                        <p
                            data-anim="split-text delay-2"
                            className="max-w-[44ch] lg:text-18 mt-5 sm:mt-7 lg:mt-12"
                        >
                            {data.text}
                        </p>

                        <div
                            data-anim="split-text delay-4"
                            className="space-y-3 md:space-y-4 mt-8 lg:mt-12"
                        >
                            {data.list.map((item) => (
                                <div
                                    key={item}
                                    className="text-14 md:text-15 leading-100 font-medium"
                                >
                                    {item}
                                </div>
                            ))}
                        </div>

                        <Accordion
                            className="*:first:border-t mt-8 lg:mt-15"
                            itemClassName="border-b border-line-1 py-5 sm:py-6 md:py-7"
                            animateDelayStart={6}
                            items={data.accordion.map((item) => ({
                                trigger: (
                                    <div className="flex items-center gap-3">
                                        <span className="size-1.5 rounded-full bg-surface-3" />

                                        <div className="text-16 md:text-20 font-medium">
                                            {item.title}
                                        </div>
                                    </div>
                                ),
                                content: (
                                    <div className="pt-3 md:pt-6">
                                        <div className="max-w-[540px]">
                                            <p>{item.text}</p>
                                        </div>
                                    </div>
                                ),
                            }))}
                        />

                        <div className="mt-8 lg:mt-15">
                            <div
                                data-anim="slide-up delay-8"
                                className="text-12 tracking-2 font-medium uppercase text-content-1 mb-8"
                            >
                                Related Projects
                            </div>

                            <div className="grid gap-1">
                                {relatedProjects.map((project) => (
                                    <Link
                                        key={project.title}
                                        data-anim="fade delay-9"
                                        href={project.url as Route}
                                        className="overflow-clip relative z-0 h-[80px] md:h-[80px] rounded-16 md:rounded-24"
                                    >
                                        <Image
                                            src={project.img.wide}
                                            alt={project.alt}
                                            sizes="(min-width: 768px) 45vw, 100vw"
                                            className="size-full object-cover"
                                        />

                                        <div className="absolute inset-0 flex justify-center items-center text-center">
                                            <div className="text-20 md:text-24 leading-100 -tracking-2 font-medium text-white">
                                                {project.title}
                                            </div>
                                        </div>
                                    </Link>
                                ))}
                            </div>
                        </div>
                    </div>

                    <div className="col-span-full md:col-[span_6/-1] lg:col-[span_5/-1] max-md:order-1">
                        <div className="sticky top-12 xl:pl-18">
                            <div className="overflow-clip w-full aspect-1/1 md:h-[calc(100vh-96px)] rounded-20 md:rounded-32">
                                <div data-anim="img-center delay-1" className="relative size-full">
                                    <Image
                                        src={data.img}
                                        alt={data.alt}
                                        sizes="(min-width: 1024px) 42vw, (min-width: 768px) 50vw, 100vw"
                                        className="size-full object-cover"
                                    />
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </SectionShift>
    );
}
