'use client';

import { useEffect, useRef, type VideoHTMLAttributes } from 'react';

import { assetUrl } from '@/lib/getImage';
import type { DataAttributes } from '@/lib/types';

export type VideoProps = DataAttributes &
    Omit<VideoHTMLAttributes<HTMLVideoElement>, 'src'> & {
        src: string;
        /**
         * Above-the-fold video (hero): native autoplay, downloaded with the page
         * instead of waiting for JavaScript and the viewport check.
         */
        eager?: boolean;
    };

/** Start loading a little before the video scrolls into view. */
const ROOT_MARGIN = '200px 0px';

/**
 * Template video: resolves `src` through `assetUrl()` and renders an mp4 source.
 *
 * `autoPlay` videos are lazy: nothing is downloaded until the video is near the
 * viewport, playback pauses when it leaves, and with `prefers-reduced-motion`
 * they do not play on their own (only the first frame is loaded). Use `eager`
 * for videos that are visible as soon as the page opens.
 */
export function Video({ src, autoPlay, preload, eager = false, ...props }: VideoProps) {
    const ref = useRef<HTMLVideoElement>(null);

    useEffect(() => {
        const video = ref.current;

        if (!video || !autoPlay) {
            return;
        }

        if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
            video.pause();

            if (!eager) {
                video.preload = 'metadata';
                video.load();
            }
            return;
        }

        if (eager) {
            return;
        }

        const observer = new IntersectionObserver(
            ([entry]) => {
                if (entry?.isIntersecting) {
                    if (video.preload === 'none') {
                        video.preload = 'auto';
                    }

                    // Muted autoplay can still be refused (e.g. low-power mode): ignore.
                    video.play().catch(() => {});
                } else {
                    video.pause();
                }
            },
            { rootMargin: ROOT_MARGIN },
        );

        observer.observe(video);

        return () => observer.disconnect();
    }, [autoPlay, eager]);

    const lazy = autoPlay && !eager;

    return (
        <video
            ref={ref}
            autoPlay={eager ? autoPlay : undefined}
            preload={lazy ? 'none' : preload}
            {...props}
        >
            <source src={assetUrl(src)} type="video/mp4" />
        </video>
    );
}
