'use client';

import { useEffect, type RefObject } from 'react';

import { imageSrc } from '@/components/ui/Image';
import { useCursor } from '@/components/providers/CursorProvider';
import { gsap, registerGsap } from '@/lib/gsap';

export type ImageTrailOptions = {
    /** Minimum pointer travel before the next layer is spawned. */
    distance?: number;
    maxImages?: number;
};

/**
 * Port of `modules/ImageTrail.js`.
 *
 * Layers are spawned inside `stackRef` (the hidden proxy stack in the hero) from
 * the cursor provider's pointer physics. Positions are relative to `rootRef`,
 * exactly like the reference, so the stack has to sit at the root's origin.
 */
export function useImageTrail(
    rootRef: RefObject<HTMLElement | null>,
    stackRef: RefObject<HTMLElement | null>,
    sources: readonly string[],
    options: ImageTrailOptions = {},
): void {
    const { distance = 100, maxImages = 20 } = options;
    const { subscribe } = useCursor();

    useEffect(() => {
        const root = rootRef.current;
        const stack = stackRef.current;

        if (!root || !stack || !sources.length) {
            return;
        }

        registerGsap();

        stack.querySelectorAll('img').forEach((image) => {
            image.style.display = 'none';
        });

        let rect = root.getBoundingClientRect();
        let currentIndex = 0;
        let enabled = false;
        let destroyed = false;

        const lastPosition = { x: 0, y: 0 };
        const layers: HTMLImageElement[] = [];

        const updateRect = () => {
            rect = root.getBoundingClientRect();
        };

        const spawn = (x: number, y: number, vx: number, vy: number) => {
            const source = sources[currentIndex];

            currentIndex = (currentIndex + 1) % sources.length;

            const image = document.createElement('img');

            image.src = imageSrc(source);
            image.alt = '';
            image.className = 'absolute inset-0 size-full rounded-24 object-cover';

            stack.append(image);
            layers.push(image);

            const throwStrength = 4;
            const offsetX = gsap.utils.clamp(-80, 80, vx * throwStrength);
            const offsetY = gsap.utils.clamp(-80, 80, vy * throwStrength);

            gsap.set(image, { x, y, scale: 0 });

            const timeline = gsap.timeline();

            timeline
                .to(image, { scale: 1, duration: 0.6, ease: 'power3.out' })
                .to(image, { x: x + offsetX, y: y + offsetY, duration: 1, ease: 'power3.out' }, 0)
                .to(
                    image,
                    {
                        scale: 0,
                        duration: 0.8,
                        delay: 0.4,
                        ease: 'power3.in',
                        onComplete: () => {
                            image.remove();

                            const index = layers.indexOf(image);

                            if (index !== -1) {
                                layers.splice(index, 1);
                            }
                        },
                    },
                    0,
                );

            if (layers.length > maxImages) {
                const oldLayer = layers.shift();

                if (oldLayer) {
                    gsap.killTweensOf(oldLayer);
                    oldLayer.remove();
                }
            }
        };

        const unsubscribe = subscribe(({ x, y, vx, vy }) => {
            if (destroyed) return;

            const inside = x >= rect.left && x <= rect.right && y >= rect.top && y <= rect.bottom;

            if (!inside) {
                enabled = false;
                return;
            }

            if (!enabled) {
                enabled = true;

                lastPosition.x = x - rect.left;
                lastPosition.y = y - rect.top;

                return;
            }

            const localX = x - rect.left;
            const localY = y - rect.top;
            const travelled = Math.hypot(localX - lastPosition.x, localY - lastPosition.y);

            if (travelled < distance) return;

            lastPosition.x = localX;
            lastPosition.y = localY;

            spawn(localX, localY, vx, vy);
        });

        window.addEventListener('scroll', updateRect, { passive: true });
        window.addEventListener('resize', updateRect);

        return () => {
            destroyed = true;

            window.removeEventListener('scroll', updateRect);
            window.removeEventListener('resize', updateRect);
            unsubscribe();

            layers.forEach((layer) => {
                gsap.killTweensOf(layer);
                layer.remove();
            });

            layers.length = 0;
        };
    }, [rootRef, stackRef, sources, distance, maxImages, subscribe]);
}
