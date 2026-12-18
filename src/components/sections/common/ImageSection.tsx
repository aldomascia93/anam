'use client';

import { useEffect, useRef } from 'react';

import { Image } from '@/components/ui/Image';
import { initParallax } from '@/lib/animations';
import { cn } from '@/lib/cn';
import type { DataAttributes } from '@/lib/types';

export type ImageSectionProps = DataAttributes & {
    className?: string;
    data: { src: string; alt?: string };
};

/** Full-width parallax image. Port of `ImageSection.astro`. */
export function ImageSection({ className, data, ...props }: ImageSectionProps) {
    const rootRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        const root = rootRef.current;

        if (!root) return;

        return initParallax(root, {
            parallax: Number(root.dataset.parallax ?? 0.4),
        });
    }, []);

    return (
        <div
            ref={rootRef}
            className={cn(
                'overflow-clip relative w-full aspect-2/3 sm:aspect-1/1 md:aspect-16/10 lg:aspect-2/1',
                className,
            )}
            data-module="parallax"
            data-parallax="0.4"
            {...props}
        >
            <Image
                src={data.src}
                alt={data.alt ?? ''}
                sizes="100vw"
                className="size-full object-cover"
            />
        </div>
    );
}
