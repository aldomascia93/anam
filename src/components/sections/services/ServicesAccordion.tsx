import Link from 'next/link';
import type { Route } from 'next';
import type { CSSProperties } from 'react';

import { Accordion } from '@/components/blocks/Accordion';
import { HoverCharsMask } from '@/components/blocks/HoverCharsMask';
import { Icon } from '@/components/ui/Icon';
import { Image } from '@/components/ui/Image';
import { Plus } from '@/components/ui/Plus';
import { Subtitle } from '@/components/ui/Subtitle';
import { Tag } from '@/components/ui/Tag';
import { services1 } from '@/data/services';
import { siteCopy } from '@/data/site';
import { cn } from '@/lib/cn';

export type ServicesAccordionProps = {
    className?: string;
};

/**
 * Services accordion with related projects. Port of `sections/ServicesAccordion.astro`
 * (`AccordionList2` behaviour).
 */
export function ServicesAccordion({ className }: ServicesAccordionProps) {
    const copy = siteCopy.services;

    return (
        <section className={cn('', className)}>
            <div className="container">
                <div data-anim-container className="grid-main">
                    <div className="col-span-full lg:col-span-3">
                        <Subtitle data-anim="slide-up delay-1" className="lg:pt-2">
                            {copy.expertiseSubtitle}
                        </Subtitle>
                    </div>

                    <div className="col-span-full lg:col-span-7">
                        <h2
                            data-anim="split-text delay-2"
                            className="max-w-[32ch] text-28 sm:text-32 md:text-40 leading-120 md:leading-130 font-medium text-content-1 max-lg:mt-6"
                        >
                            {copy.expertiseLead}
                            <span className="text-title-1">{copy.expertiseHighlight}</span>
                            {copy.expertiseTail}
                        </h2>

                        <div
                            data-anim="fade delay-4"
                            className="size-1.5 rounded-full bg-surface-3 mt-12 md:mt-16"
                        />
                    </div>
                </div>

                <Accordion
                    className="pt-8 md:pt-15"
                    itemClassName="first:border-t border-b border-line-1"
                    triggerProps={{ 'data-hover-tr': '' }}
                    variant="list2"
                    animateDelayStart={2}
                    data-accordion-switch
                    data-module="accordion-list-2"
                    data-accordion-list-2=""
                    items={services1.map((item, index) => ({
                        trigger: (
                            <div>
                                <div className="grid-main py-5 md:py-6 lg:py-8">
                                    <div className="col-span-1 md:col-span-6 lg:col-span-3">
                                        <div className="text-10 sm:text-12 md:text-14 -tracking-1 text-content-1">
                                            {String(index + 1).padStart(2, '0')}
                                        </div>
                                    </div>

                                    <div className="col-span-10 md:col-[1/span_6] lg:col-span-5">
                                        <div className="max-sm:max-w-[16ch] text-18 sm:text-20 md:text-24 leading-120 font-medium -tracking-2 text-title-1">
                                            <HoverCharsMask
                                                text={item.title}
                                                variant="md"
                                                hoverTrigger="[data-hover-tr]"
                                            />
                                        </div>
                                    </div>

                                    <div className="col-[span_1/-1] lg:col-[span_1/-1] row-span-2">
                                        <div className="flex justify-end items-center size-full">
                                            <Plus size="size-3 md:size-4" line="sm" />
                                        </div>
                                    </div>
                                </div>
                            </div>
                        ),
                        content: (
                            <div>
                                <div className="grid-main py-8 lg:py-12">
                                    <div className="hidden md:block col-span-full md:col-span-6 lg:col-span-3">
                                        <div className="text-12 sm:text-14 -tracking-1 text-content-1">
                                            {String(index + 1).padStart(2, '0')}
                                        </div>
                                    </div>

                                    <div className="col-[1/-2] md:col-[1/span_6] lg:col-span-5 max-sm:row-1">
                                        <div>
                                            <h3
                                                className="max-w-[16ch] text-24 md:text-32 leading-120 font-medium"
                                                data-title
                                            >
                                                {item.title}
                                            </h3>

                                            <p className="max-w-[40ch] mt-4 lg:mt-6" data-text>
                                                {item.text}
                                            </p>
                                        </div>

                                        <div className="flex flex-col gap-4 lg:gap-4 mt-8 lg:mt-10" data-projects>
                                            {item.relatedProjects.map((project) => (
                                                <Link
                                                    key={`${project.title}-${project.url}`}
                                                    href={project.url as Route}
                                                    className="hoverRelatedProject-1 flex items-center gap-4 sm:gap-5"
                                                >
                                                    <div
                                                        className="hover__imgWrap relative overflow-clip w-[100px] sm:w-[120px] aspect-5/4 rounded-20"
                                                        style={{ '--rounded': '20px' } as CSSProperties}
                                                    >
                                                        <Image
                                                            src={project.img.wide}
                                                            alt={project.alt}
                                                            sizes="(min-width: 640px) 120px, 100px"
                                                            className="size-full object-cover"
                                                        />
                                                    </div>

                                                    <div className="pt-1">
                                                        <div className="hover__title flex items-center gap-x-2">
                                                            <h4 className="max-w-[12ch] text-18 sm:text-20 font-medium">
                                                                {project.title}
                                                            </h4>

                                                            <Icon
                                                                name="arrow-right"
                                                                className="size-4"
                                                            />
                                                        </div>

                                                        <p className="hover__text max-w-[26ch] text-12 sm:text-14 leading-130 mt-3">
                                                            {project.shortText}
                                                        </p>
                                                    </div>
                                                </Link>
                                            ))}
                                        </div>
                                    </div>

                                    <div className="col-span-full md:col-span-6 lg:col-span-4 xl:col-span-3">
                                        <div className="mt-8 lg:mt-0">
                                            <div
                                                className="text-10 sm:text-12 lg:text-14 leading-100 tracking-2 font-medium uppercase text-content-1"
                                                data-caption
                                            >
                                                Subservices
                                            </div>

                                            <div className="flex flex-wrap gap-x-1 gap-y-1.5 mt-4 sm:mt-5" data-tags>
                                                {item.tags.map((tag) => (
                                                    <Tag key={tag} text={tag} />
                                                ))}
                                            </div>
                                        </div>
                                    </div>

                                    <div className="col-[span_1/-1] max-sm:row-1">
                                        <div className="flex justify-end">
                                            <div className="w-3 md:w-4 border-[1px] border-line-2" />
                                        </div>
                                    </div>
                                </div>
                            </div>
                        ),
                    }))}
                />
            </div>
        </section>
    );
}
