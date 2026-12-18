'use client';

import { useEffect, useRef, type ReactNode } from 'react';

import { cn } from '@/lib/cn';
import { gsap, registerGsap } from '@/lib/gsap';
import { breakpoints } from '@/lib/media';
import type { DataAttributes } from '@/lib/types';

export type SliderProps = DataAttributes & {
    className?: string;
    trackClassName?: string;
    children?: ReactNode;
};

const CONFIG = {
    swipeThreshold: 50,
    swipeVelocity: 0.8,
    lerp: 0.12,
};

/**
 * Port of `modules/BaseSlider.js`. Drag-to-scroll is active on `lg+` only; below
 * `lg` the track keeps its natural layout and the page scrolls normally.
 */
export function Slider({ className, trackClassName, children, ...props }: SliderProps) {
    const rootRef = useRef<HTMLDivElement>(null);
    const trackRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        registerGsap();

        const root = rootRef.current;
        const track = trackRef.current;

        if (!root || !track) return;

        const media = window.matchMedia(`(min-width: ${breakpoints.lg}px)`);

        let initialized = false;
        let dragging = false;
        let velocity = 0;
        let lastX = 0;
        let dragStartX = 0;
        let startX = 0;
        let points: number[] = [];
        let minX = 0;
        let maxX = 0;
        let targetX = 0;
        let currentX = 0;

        const items = () => Array.from(root.querySelectorAll<HTMLElement>('[data-slide]'));

        const refresh = () => {
            const rootRect = root.getBoundingClientRect();

            points = items().map((item) => {
                const rect = item.getBoundingClientRect();

                return targetX + rootRect.left - rect.left;
            });

            minX = points[points.length - 1] ?? 0;
            maxX = points[0] ?? 0;

            targetX = gsap.utils.clamp(minX, maxX, targetX);
            currentX = targetX;
        };

        const update = () => {
            currentX = gsap.utils.interpolate(currentX, targetX, CONFIG.lerp);

            gsap.set(track, { x: currentX });
        };

        const closestIndex = () => {
            let closest = 0;
            let distance = Infinity;

            points.forEach((point, index) => {
                const diff = Math.abs(point - targetX);

                if (diff < distance) {
                    distance = diff;
                    closest = index;
                }
            });

            return closest;
        };

        const snap = () => {
            let closest = points[0] ?? 0;
            let distance = Infinity;
            let currentIndex = 0;

            points.forEach((point, index) => {
                const diff = Math.abs(point - targetX);

                if (diff < distance) {
                    distance = diff;
                    closest = point;
                    currentIndex = index;
                }
            });

            const currentDistance = Math.abs(points[currentIndex] - (points[currentIndex + 1] ?? 0));

            if (distance > currentDistance * 0.5) {
                const next =
                    targetX < closest ? points[currentIndex + 1] : points[currentIndex - 1];

                if (next !== undefined) {
                    closest = next;
                }
            }

            targetX = gsap.utils.clamp(minX, maxX, closest);
        };

        const swipe = () => {
            const currentIndex = closestIndex();
            let nextIndex = currentIndex + (velocity < 0 ? 1 : -1);

            nextIndex = gsap.utils.clamp(0, Math.max(points.length - 1, 0), nextIndex);
            targetX = points[nextIndex] ?? targetX;
        };

        const onPointerDown = (event: PointerEvent) => {
            event.preventDefault();

            dragging = true;
            velocity = 0;
            lastX = event.clientX;
            dragStartX = targetX;
            startX = event.clientX - targetX;

            track.setPointerCapture(event.pointerId);
        };

        const onPointerMove = (event: PointerEvent) => {
            if (!dragging) return;

            const x = event.clientX;

            velocity = gsap.utils.interpolate(velocity, x - lastX, 0.2);
            lastX = x;

            let nextX = x - startX;

            if (nextX > maxX) {
                nextX = maxX + (nextX - maxX) * 0.25;
            }

            if (nextX < minX) {
                nextX = minX + (nextX - minX) * 0.25;
            }

            targetX = nextX;
        };

        const onPointerUp = () => {
            if (!dragging) return;

            dragging = false;

            const distance = targetX - dragStartX;
            const isSwipe =
                Math.abs(distance) > CONFIG.swipeThreshold ||
                Math.abs(velocity) > CONFIG.swipeVelocity;

            if (isSwipe) {
                swipe();
            } else {
                snap();
            }
        };

        const init = () => {
            if (initialized) return;

            initialized = true;

            root.style.touchAction = 'none';
            root.style.userSelect = 'none';
            root.style.cursor = 'grab';

            refresh();

            track.addEventListener('pointerdown', onPointerDown);
            window.addEventListener('pointermove', onPointerMove);
            window.addEventListener('pointerup', onPointerUp);
            window.addEventListener('resize', refresh);
            gsap.ticker.add(update);
        };

        const destroy = () => {
            if (!initialized) return;

            initialized = false;
            dragging = false;

            gsap.ticker.remove(update);

            track.removeEventListener('pointerdown', onPointerDown);
            window.removeEventListener('pointermove', onPointerMove);
            window.removeEventListener('pointerup', onPointerUp);
            window.removeEventListener('resize', refresh);

            gsap.set(track, { clearProps: 'transform' });

            root.style.touchAction = '';
            root.style.userSelect = '';
            root.style.cursor = '';
        };

        const onMediaChange = () => {
            if (media.matches) {
                init();
            } else {
                destroy();
            }
        };

        onMediaChange();
        media.addEventListener('change', onMediaChange);

        return () => {
            media.removeEventListener('change', onMediaChange);
            destroy();
        };
    }, []);

    return (
        <div ref={rootRef} className={cn(className)} data-slider {...props}>
            <div
                ref={trackRef}
                className={cn('flex gap-1 pt-12 lg:pt-0', trackClassName)}
                data-track
            >
                {children}
            </div>
        </div>
    );
}
