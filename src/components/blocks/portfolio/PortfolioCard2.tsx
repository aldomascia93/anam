'use client';

import { useGSAP } from '@gsap/react';
import Link from 'next/link';
import type { Route } from 'next';
import { useRef } from 'react';

import { Image } from '@/components/ui/Image';
import { Video } from '@/components/ui/Video';
import type { Project } from '@/data/projects';
import { initParallax } from '@/lib/animations';
import { cn } from '@/lib/cn';
import { registerGsap } from '@/lib/gsap';
import type { DataAttributes } from '@/lib/types';

export type PortfolioCard2Props = DataAttributes & {
    /** `videoPreview` is optional: `home-7` reuses the asymmetric grid projects. */
    data: Project & { videoPreview?: string };
    className?: string;
    isTextHidden?: boolean;
    isParallaxOff?: boolean;
    titleTag?: 'h2' | 'h3';
    /** Keeps console clean while `/projects-single-*` is not ported yet. */
    prefetch?: boolean;
};

/** Port of `portfolio/PortfolioCard2.astro`. */
export function PortfolioCard2({
    data,
    className = 'aspect-3/4 lg:aspect-5/4',
    isTextHidden = false,
    isParallaxOff = false,
    titleTag: TitleTag = 'h3',
    prefetch,
    ...props
}: PortfolioCard2Props) {
    const rootRef = useRef<HTMLDivElement>(null);

    useGSAP(
        () => {
            registerGsap();

            const root = rootRef.current;

            if (!root || isParallaxOff) return;

            const target = root.querySelector<HTMLElement>('[data-parallax]');

            if (!target) return;

            return initParallax(target, { parallax: 0.2 });
        },
        { scope: rootRef },
    );

    return (
        <div
            ref={rootRef}
            className={cn('hoverImg-2 overflow-clip relative z-0', className)}
            {...props}
        >
            <Link
                href={data.url as Route}
                className="absolute inset-0 z-2"
                aria-label={`View project: ${data.title}`}
                prefetch={prefetch}
            />

            <div className="hoverImg__imgWrap overflow-clip absolute inset-0 -z-1 rounded-20 md:rounded-24">
                <div
                    className="hoverImg__img relative size-full"
                    data-module={isParallaxOff ? undefined : 'parallax'}
                    data-parallax={isParallaxOff ? undefined : '0.2'}
                >
                    <Image
                        src={data.img.portrait}
                        alt={data.alt}
                        sizes="(min-width: 1024px) 50vw, 100vw"
                        className="size-full object-cover"
                    />
                </div>

                <div className="absolute inset-0 z-0 bg-black/10" />

                {data.videoPreview ? (
                    <div className="hoverImg__overlay absolute inset-0 z-1 bg-black/50" />
                ) : null}
            </div>

            {data.videoPreview ? (
                <div className="absolute inset-0 z-1">
                    <div className="flex justify-center items-center size-full">
                        <div className="hoverImg__video overflow-clip w-[75%] aspect-16/9 rounded-16">
                            <Video
                                autoPlay
                                muted
                                playsInline
                                loop
                                src={data.videoPreview}
                                className="size-full object-cover"
                            />
                        </div>
                    </div>
                </div>
            ) : null}

            <div className="flex flex-col justify-between h-full p-6 md:p-8 lg:p-10">
                <div className="flex justify-between items-center">
                    <div className="flex flex-wrap gap-1 sm:gap-2">
                        {data.tags?.slice(0, 2).map((tag) => (
                            <div
                                key={tag}
                                className="text-12 md:text-14 leading-100 font-medium border border-line-1 rounded-full px-3 py-2"
                            >
                                {tag}
                            </div>
                        ))}
                    </div>
                </div>

                <div className="grid gap-y-5">
                    {!isTextHidden ? (
                        <div className="max-w-[24ch] text-14 leading-130 font-medium text-body-1">
                            {data.shortText}
                        </div>
                    ) : null}

                    <TitleTag className="text-32 md:text-36 lg:text-48 font-medium">
                        {data.title}
                    </TitleTag>
                </div>
            </div>
        </div>
    );
}
