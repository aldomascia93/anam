'use client';

import { useEffect, useRef } from 'react';

import { Video } from '@/components/ui/Video';
import { initParallax } from '@/lib/animations';
import { cn } from '@/lib/cn';
import type { DataAttributes } from '@/lib/types';

export type VideoAutoplayProps = DataAttributes & {
    className?: string;
    data: { src: string };
};

/** Full-bleed looping video with parallax. Port of `VideoAutoplay.astro`. */
export function VideoAutoplay({ className, data, ...props }: VideoAutoplayProps) {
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
        <div ref={rootRef} className={cn('overflow-clip', className)} {...props}>
            <div
                className="w-full aspect-2/3 sm:aspect-1/1 md:aspect-16/10 lg:aspect-16/9 lg:aspect-2/1"
                data-module="parallax"
                data-parallax="0.4"
            >
                <Video
                    autoPlay
                    muted
                    playsInline
                    loop
                    src={data.src}
                    className="size-full object-cover"
                />
            </div>
        </div>
    );
}
