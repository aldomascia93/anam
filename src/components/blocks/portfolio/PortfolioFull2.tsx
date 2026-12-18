'use client';

import { useGSAP } from '@gsap/react';
import Link from 'next/link';
import type { Route } from 'next';
import { useRef, type CSSProperties } from 'react';

import { Marquee } from '@/components/blocks/Marquee';
import { Image } from '@/components/ui/Image';
import { Plus } from '@/components/ui/Plus';
import type { Project } from '@/data/projects';
import { initParallax } from '@/lib/animations';
import { cn } from '@/lib/cn';
import { registerGsap } from '@/lib/gsap';
import type { DataAttributes } from '@/lib/types';

export type PortfolioFull2Props = DataAttributes & {
    data: Project;
    className?: string;
    /** Keeps the console clean while `/projects-single-*` is not ported yet. */
    prefetch?: boolean;
};

/** Port of `portfolio/PortfolioFull2.astro` (marquee title behind a portrait). */
export function PortfolioFull2({ data, className, prefetch, ...props }: PortfolioFull2Props) {
    const rootRef = useRef<HTMLDivElement>(null);

    useGSAP(
        () => {
            registerGsap();

            const root = rootRef.current;

            if (!root) return;

            const target = root.querySelector<HTMLElement>('[data-parallax]');

            if (!target) return;

            return initParallax(target, { parallax: 0.1 });
        },
        { scope: rootRef },
    );

    return (
        <div ref={rootRef} data-anim-container className={cn('relative', className)} {...props}>
            <Link
                href={data.url as Route}
                className="absolute inset-0 z-1"
                aria-label={`View project: ${data.title}`}
                prefetch={prefetch}
            />

            <div className="flex flex-col items-center mb-6 md:mb-10">
                <Plus size="xs" line="sm" color="text-content-base" data-anim="slide-up" />

                <div
                    data-anim="slide-up delay-1"
                    className="max-w-[220px] flex flex-wrap justify-center items-center gap-1 md:gap-2 text-center mt-8 md:mt-10"
                >
                    {data.tags?.slice(0, 3).map((tag) => (
                        <div
                            key={tag}
                            className="text-10 md:text-12 leading-100 tracking-2 font-medium uppercase text-content-1"
                        >
                            {tag}
                        </div>
                    ))}
                </div>
            </div>

            <div className="relative z-0 flex justify-center items-center">
                <div data-anim="fade delay-5" className="overflow-clip absolute w-full -z-1">
                    <Marquee variant="md" text={data.title} />
                </div>

                <div
                    data-anim="img-center delay-1"
                    style={{ '--rounded': '24px' } as CSSProperties}
                    className="overflow-clip w-[240px] sm:w-[350px] aspect-2/3 rounded-24"
                >
                    <div className="relative size-full" data-module="parallax" data-parallax="0.1">
                        <Image
                            src={data.img.portrait}
                            alt={data.alt}
                            sizes="(min-width: 640px) 350px, 240px"
                            className="size-full object-cover"
                        />
                    </div>
                </div>
            </div>

            <div className="flex flex-col items-center mt-6 md:mt-10">
                <h2 data-anim="split-text delay-5" className="text-28 mb-2.5">
                    {data.title}
                </h2>

                <div
                    data-anim="split-text delay-6"
                    className="text-14 sm:text-16 leading-100 tracking-2 font-medium text-body-1"
                >
                    {data.client}, {data.year}
                </div>

                <button
                    type="button"
                    data-anim="split-text delay-7"
                    className="text-12 sm:text-16 leading-100 font-semibold mt-5"
                >
                    Show case
                </button>
            </div>
        </div>
    );
}
