'use client';

import { useGSAP } from '@gsap/react';
import Link from 'next/link';
import type { Route } from 'next';
import { useRef } from 'react';

import { Image } from '@/components/ui/Image';
import { Video } from '@/components/ui/Video';
import type { AsymmetricProject } from '@/data/projects';
import { initParallax } from '@/lib/animations';
import { cn } from '@/lib/cn';
import { registerGsap } from '@/lib/gsap';
import type { DataAttributes } from '@/lib/types';

export type PortfolioCardProps = DataAttributes & {
    data: AsymmetricProject;
    className?: string;
    imgClass?: string;
    titleTag?: 'h2' | 'h3';
    /** Keeps the console clean while `/projects-single-*` is not ported yet. */
    prefetch?: boolean;
};

/** Asymmetric project card. Port of `portfolio/PortfolioCard.astro`. */
export function PortfolioCard({
    data,
    className,
    imgClass,
    titleTag: TitleTag = 'h3',
    prefetch,
    ...props
}: PortfolioCardProps) {
    const rootRef = useRef<HTMLDivElement>(null);

    useGSAP(
        () => {
            registerGsap();

            const root = rootRef.current;

            if (!root) return;

            const target = root.querySelector<HTMLElement>('[data-parallax]');

            if (!target) return;

            return initParallax(target, {
                parallax: Number(target.dataset.parallax ?? 0.2),
            });
        },
        { scope: rootRef },
    );

    return (
        <div ref={rootRef} className={cn('hoverImg-1 relative', className)} {...props}>
            <Link
                href={data.url as Route}
                className="absolute inset-0 z-1"
                aria-label={`View project: ${data.title}`}
                prefetch={prefetch}
            />

            <div className="hoverImg__imgWrap overflow-clip relative rounded-20 lg:rounded-24">
                <div className="hoverImg__img">
                    <div data-anim="img-center">
                        <div
                            className={cn('relative', imgClass ?? data.imgClass)}
                            data-module="parallax"
                            data-parallax="0.2"
                        >
                            <Image
                                className="size-full object-cover"
                                src={data.img.portrait}
                                alt={data.alt}
                                sizes="(min-width: 1024px) 58vw, (min-width: 768px) 50vw, 100vw"
                            />
                        </div>
                    </div>
                </div>

                {data.logo ? (
                    <div className="absolute inset-0 z-1 grid place-content-center">
                        <Image
                            src={data.logo}
                            alt={data.logoAlt ?? ''}
                            width={data.logoWidth ?? 182}
                            height={data.logoHeight ?? 40}
                            sizes="(min-width: 1024px) 242px, 182px"
                            className="h-[32px] md:h-[36px] lg:h-[48px] w-auto"
                        />
                    </div>
                ) : null}

                <div className="hoverImg__overlay absolute inset-0 z-1 bg-black/50" />

                {data.videoPreview ? (
                    <div className="absolute inset-0 z-2 flex justify-center items-center">
                        <div className="hoverImg__video overflow-clip min-w-[360px] w-[65%] aspect-5/3 rounded-16">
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
                ) : null}
            </div>

            <div className="flex justify-between pt-4 md:pt-6 lg:pt-8">
                <div>
                    <div className="hoverImg__info flex gap-3">
                        {data.tags?.slice(0, 2).map((tag) => (
                            <div
                                key={tag}
                                className="text-10 sm:text-12 lg:text-14 leading-100 tracking-2 font-medium uppercase text-content-1"
                            >
                                {tag}
                            </div>
                        ))}
                    </div>

                    <TitleTag className="hoverImg__title text-28 md:text-32 xl:text-40 leading-120 font-medium mt-3">
                        {data.title}
                    </TitleTag>
                </div>

                <div className="hoverImg__caption text-10 sm:text-12 lg:text-14 leading-100 font-medium">
                    {data.year}
                </div>
            </div>
        </div>
    );
}
