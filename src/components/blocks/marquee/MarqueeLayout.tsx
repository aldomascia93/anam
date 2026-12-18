'use client';

import { useEffect, useRef, type ReactNode } from 'react';

import { useSmoothScroll } from '@/components/providers/SmoothScrollProvider';
import { cn } from '@/lib/cn';
import { gsap, ScrollTrigger, registerGsap } from '@/lib/gsap';
import type { DataAttributes } from '@/lib/types';

export type MarqueeLayoutProps = DataAttributes & {
    className?: string;
    wrapperClass?: string;
    children?: ReactNode;
};

const CONFIG = {
    speed: 120,
    direction: 'left',
    maxImpulse: 2200,
    impulseScrub: 0.2,
    autoFill: true,
} as const;

/**
 * Base marquee track. Port of `layouts/ui/MarqueeLayout.astro` +
 * `modules/Marquee.js`.
 *
 * The line is duplicated at runtime so the loop is seamless. Unlike the
 * reference, the extra copies are cloned nodes instead of an `innerHTML +=`
 * write: React keeps ownership of the original children and the clones can be
 * removed safely on resize/unmount.
 */
export function MarqueeLayout({
    className,
    wrapperClass,
    children,
    ...props
}: MarqueeLayoutProps) {
    const rootRef = useRef<HTMLDivElement>(null);
    const lineRef = useRef<HTMLDivElement>(null);
    const { lenis } = useSmoothScroll();

    useEffect(() => {
        registerGsap();

        const root = rootRef.current;
        const line = lineRef.current;

        if (!root || !line) {
            return;
        }

        const speed = Number(root.dataset.speed ?? CONFIG.speed);
        const configuredDirection = root.dataset.direction ?? CONFIG.direction;

        const originals = Array.from(line.children) as HTMLElement[];

        let clones: HTMLElement[] = [];
        let ticker: ((time: number, deltaMS: number) => void) | null = null;
        let scrollTrigger: ScrollTrigger | null = null;
        let detachLenis: (() => void) | null = null;
        let width = root.clientWidth;

        const removeClones = () => {
            clones.forEach((clone) => clone.remove());
            clones = [];
        };

        const destroy = () => {
            if (ticker) {
                gsap.ticker.remove(ticker);
                ticker = null;
            }

            if (detachLenis) {
                detachLenis();
                detachLenis = null;
            }

            if (scrollTrigger) {
                scrollTrigger.kill();
                scrollTrigger = null;
            }

            removeClones();
            gsap.set(line, { x: 0 });
        };

        const build = () => {
            removeClones();

            const contentWidth = line.scrollWidth;

            if (!contentWidth) {
                return;
            }

            const viewportWidth = root.clientWidth;
            let copies = 2;

            if (CONFIG.autoFill) {
                copies = Math.max(2, Math.ceil(viewportWidth / contentWidth) + 1);
            }

            for (let i = 1; i < copies; i += 1) {
                originals.forEach((node) => {
                    const clone = node.cloneNode(true) as HTMLElement;

                    clone.querySelectorAll('img').forEach((image) => {
                        image.loading = 'eager';
                    });

                    line.appendChild(clone);
                    clones.push(clone);
                });
            }

            const distance = contentWidth;
            const directionMultiplier = configuredDirection === 'left' ? -1 : 1;

            let position = 0;
            let impulse = 0;
            let targetImpulse = 0;
            let direction = directionMultiplier;

            const setX = gsap.quickSetter(line, 'x', 'px');

            ticker = (_time, deltaMS) => {
                const dt = deltaMS / 1000;
                const scrub = 1 - Math.pow(1 - CONFIG.impulseScrub, dt * 60);

                impulse += (targetImpulse - impulse) * scrub;
                targetImpulse *= Math.pow(0.03, dt);

                const currentSpeed = speed + impulse;
                position += direction * currentSpeed * dt;

                if (position >= distance) {
                    position -= distance;
                }

                if (position < 0) {
                    position += distance;
                }

                setX(-position);
            };

            gsap.ticker.add(ticker);

            if (lenis) {
                const onScroll = (instance: { velocity: number }) => {
                    if (Math.abs(instance.velocity) < 0.01) return;

                    direction = (instance.velocity > 0 ? -1 : 1) * directionMultiplier;

                    targetImpulse = Math.min(CONFIG.maxImpulse, Math.abs(instance.velocity) * 35);
                };

                lenis.on('scroll', onScroll);

                detachLenis = () => lenis.off('scroll', onScroll);
            } else {
                scrollTrigger = ScrollTrigger.create({
                    trigger: root,
                    start: 'top bottom',
                    end: 'bottom top',
                    onUpdate: (self) => {
                        const velocity = self.getVelocity();

                        if (Math.abs(velocity) < 1) return;

                        direction = (velocity > 0 ? -1 : 1) * directionMultiplier;

                        targetImpulse = Math.min(CONFIG.maxImpulse, Math.abs(velocity) / 8);
                    },
                });
            }
        };

        build();

        const resizeObserver = new ResizeObserver(() => {
            if (Math.abs(root.clientWidth - width) < 1) {
                return;
            }

            width = root.clientWidth;
            destroy();
            build();
        });

        resizeObserver.observe(root);

        return () => {
            resizeObserver.disconnect();
            destroy();
        };
    }, [lenis]);

    return (
        <div
            ref={rootRef}
            className={cn('overflow-clip', className)}
            data-module="marquee"
            data-marquee
            {...props}
        >
            <div ref={lineRef} className={cn('w-max', wrapperClass)} data-marquee-line>
                {children}
            </div>
        </div>
    );
}
