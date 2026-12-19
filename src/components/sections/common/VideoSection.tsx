'use client';

import { useEffect, useRef, type ReactNode } from 'react';

import { Image } from '@/components/ui/Image';
import { Play } from '@/components/ui/Play';
import { siteCopy } from '@/data/site';
import { cn } from '@/lib/cn';
import { initParallax } from '@/lib/animations';
import type { DataAttributes } from '@/lib/types';

import { VideoModal } from '@/components/blocks/VideoModal';

export type VideoSectionProps = DataAttributes & {
    className?: string;
    img: string;
    alt?: string;
    title: ReactNode;
};

/** Anteprima video con immagine in parallasse e lightbox. */
export function VideoSection({ className, img, alt = '', title, ...props }: VideoSectionProps) {
    const rootRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        const root = rootRef.current;

        if (!root) return;

        const parallax = root.querySelector<HTMLElement>('[data-module="parallax"]');

        if (!parallax) return;

        return initParallax(parallax, {
            parallax: Number(parallax.dataset.parallax ?? 0.4),
        });
    }, []);

    return (
        <div
            ref={rootRef}
            className={cn('dark px-0.5 lg:px-2', className)}
            data-module="video-modal"
            data-video-section
            {...props}
        >
            <div className="overflow-hidden relative z-0 rounded-24 lg:rounded-32">
                <div
                    className="relative w-full aspect-2/3 sm:aspect-1/1 md:aspect-16/10 lg:aspect-16/9 lg:aspect-2/1"
                    data-module="parallax"
                    data-parallax="0.4"
                >
                    <Image src={img} alt={alt} sizes="100vw" className="size-full object-cover" />
                </div>

                <div className="absolute inset-0 z-1 bg-linear-to-t from-black/60 to-black/45" />

                <div className="absolute top-1/2 left-1/2 z-5 -translate-x-1/2 -translate-y-1/2">
                    <Play size="lg" aria-label={siteCopy.a11y.playVideo} data-video-open />
                </div>

                <VideoModal type="youtube" src="ANYfx4-jyqY" />

                <div className="absolute inset-0 z-2 flex flex-col justify-between p-6 sm:p-8 md:p-10 lg:p-16">
                    <div className="flex justify-between w-full text-12 sm:text-14 font-medium uppercase">
                        <div>{siteCopy.video.brand}</div>
                        <div>{siteCopy.video.duration}</div>
                    </div>

                    <h2 className="max-sm:max-w-[14ch] text-24 md:text-32 lg:text-48 font-semibold lg:leading-120">
                        {title}
                    </h2>
                </div>
            </div>
        </div>
    );
}
