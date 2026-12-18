'use client';

import Link from 'next/link';
import type { Route } from 'next';
import { useEffect, useRef } from 'react';

import { Image } from '@/components/ui/Image';
import type { Project } from '@/data/projects';
import { initParallax, initSectionScrollShift } from '@/lib/animations';
import { cn } from '@/lib/cn';
import type { DataAttributes } from '@/lib/types';

export type PortfolioScrollSectionTestProps = DataAttributes & {
    className?: string;
    data: readonly Project[];
};

/**
 * Full-screen project panels with a parallax still. Port of
 * `sections/scroll/PortfolioScrollSectionTest.astro`.
 */
export function PortfolioScrollSectionTest({
    className,
    data,
    ...props
}: PortfolioScrollSectionTestProps) {
    const rootRef = useRef<HTMLElement>(null);

    useEffect(() => {
        const root = rootRef.current;

        if (!root) return;

        const cleanups = [
            ...Array.from(root.querySelectorAll<HTMLElement>('[data-section-shift]')).map(
                (element) => initSectionScrollShift(element),
            ),
            ...Array.from(root.querySelectorAll<HTMLElement>('[data-parallax]')).map((element) =>
                initParallax(element),
            ),
        ];

        return () => cleanups.forEach((cleanup) => cleanup());
    }, []);

    return (
        <section ref={rootRef} className={cn('relative', className)} {...props}>
            {data.map((project) => (
                <div
                    key={project.title}
                    className="overflow-clip relative flex min-h-[90vh] md:min-h-[105vh] py-8 lg:py-20 z-0"
                    data-module="section-shift"
                    data-section-shift
                >
                    <Link
                        href={project.url as Route}
                        className="absolute inset-0 z-2"
                        aria-label={project.title}
                    />

                    <div className="absolute inset-0 -z-1">
                        <div className="relative size-full" data-module="parallax" data-parallax="0.4">
                            <Image
                                src={project.img.wide}
                                alt={project.alt}
                                sizes="100vw"
                                className="contrast-112 saturate-108 brigtness-106 sm:blur-[8px] size-full object-cover"
                            />
                        </div>

                        <div className="absolute inset-0 bg-black/15 md:bg-black/25" />
                    </div>

                    <div className="container min-h-full">
                        <div className="relative flex flex-col md:grid h-full">
                            <div className="grid-main gap-y-5">
                                <div className="col-span-full md:col-span-3">
                                    <div className="size-1.5 bg-surface-3 rounded-full" />
                                </div>

                                <div className="col-span-6 lg:col-span-3">
                                    <div className="flex items-center gap-2 text-12 leading-100 tracking-2 font-medium uppercase">
                                        <div className="text-content-1">Date</div>

                                        <div>{project.date}</div>
                                    </div>
                                </div>

                                <div className="col-span-6 lg:col-span-3">
                                    <div className="flex items-center gap-2 text-12 leading-100 tracking-2 font-medium uppercase">
                                        <div className="text-content-1">Timeline</div>

                                        <div>{project.timeline}</div>
                                    </div>
                                </div>
                            </div>

                            <div className="lg:absolute grid-main md:self-center">
                                <div className="col-span-full md:col-span-6">
                                    <div className="max-w-[24ch] text-10 md:text-12 leading-130 font-medium uppercase my-3">
                                        {project.shortText}
                                    </div>
                                </div>
                            </div>

                            <div className="grid-main md:self-end place-content-end h-full">
                                <div className="col-span-full sm:col-span-6 lg:col-[4/span_6] self-end">
                                    <h2 className="max-w-[160px] text-40 md:text-60 lg:text-80 font-medium leading-100 -tracking-3 my-5">
                                        {project.title}
                                    </h2>
                                </div>

                                <div className="col-span-full sm:col-span-6 lg:col-[span_3/-1] hidden sm:block justify-items-end">
                                    <div className="relative overflow-clip w-full max-w-[320px] aspect-2/3 rounded-24 contrast-112 saturate-108 brigtness-106">
                                        <Image
                                            src={project.img.portrait}
                                            alt={project.alt}
                                            sizes="320px"
                                            className="size-full object-cover"
                                        />
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            ))}
        </section>
    );
}
