'use client';

import { useGSAP } from '@gsap/react';
import Link from 'next/link';
import type { Route } from 'next';
import { useRef } from 'react';

import { Image } from '@/components/ui/Image';
import { gsap, registerGsap } from '@/lib/gsap';

import { Marquee } from '../Marquee';

export type ProjectsNavProps = {
    href: string;
    img: string;
    alt: string;
    title: string;
};

/**
 * “Next Project” card between project pages. Port of
 * `components/blocks/portfolioSingle/ProjectsNav.astro` + `modules/CardScrollReveal.js`.
 */
export function ProjectsNav({ href, img, alt, title }: ProjectsNavProps) {
    const rootRef = useRef<HTMLDivElement>(null);

    useGSAP(
        () => {
            registerGsap();

            const root = rootRef.current;

            if (!root) return;

            const cardWrap = root.querySelector<HTMLElement>('[data-reveal-cardwrap]');
            const card = root.querySelector<HTMLElement>('[data-reveal-card]');
            const image = root.querySelector<HTMLElement>('[data-reveal-image]');

            if (!cardWrap || !card || !image) return;

            gsap.set(cardWrap, {
                x: 80,
                y: 120,
                rotationZ: -14,
                scale: 0.92,
                transformOrigin: 'center center',
                transformPerspective: 1200,
            });

            gsap.set(card, {
                rotationY: -12,
                rotationX: 6,
                transformOrigin: 'center center',
            });

            const timeline = gsap.timeline({
                scrollTrigger: {
                    trigger: root,
                    start: 'top bottom',
                    end: 'bottom top',
                    scrub: 1,
                },
            });

            timeline.to(cardWrap, {
                x: 0,
                y: 0,
                rotationZ: -6,
                scale: 1,
                ease: 'none',
            });

            timeline.to(
                card,
                {
                    rotationY: 0,
                    rotationX: 0,
                    ease: 'none',
                },
                '<',
            );

            timeline.fromTo(
                image,
                {
                    clipPath: 'inset(10% round 24px)',
                    scale: 1.1,
                },
                {
                    clipPath: 'inset(0% round 24px)',
                    scale: 1.0,
                    ease: 'none',
                },
                '<',
            );

            timeline.to(cardWrap, {
                x: -80,
                y: -180,
                rotationZ: 0,
                scale: 0.92,
                ease: 'none',
            });

            timeline.to(
                card,
                {
                    rotationY: -12,
                    rotationX: 6,
                    ease: 'none',
                },
                '<',
            );

            timeline.fromTo(
                image,
                {
                    clipPath: 'inset(0% round 24px)',
                    scale: 1.0,
                },
                {
                    clipPath: 'inset(10% round 24px)',
                    scale: 1.1,
                    ease: 'none',
                },
                '<',
            );

            return () => {
                timeline.scrollTrigger?.kill();
                timeline.kill();
            };
        },
        { scope: rootRef, revertOnUpdate: true },
    );

    return (
        <div
            ref={rootRef}
            className="overflow-clip relative z-0 h-screen"
            data-module="reveal-card"
            data-reveal-card-container
        >
            <div className="flex flex-col justify-center h-full">
                <Marquee variant="md" delimeter="dot" text={title} />

                <div className="absolute left-1/2 -translate-x-1/2" data-reveal-cardwrap>
                    <div className="transform-3d" data-reveal-card>
                        <Link
                            href={href as Route}
                            className="overflow-clip relative block w-[160px] md:w-[220px] lg:w-[280px] aspect-2/3 rounded-24"
                        >
                            <Image
                                src={img}
                                alt={alt}
                                sizes="(min-width: 1024px) 280px, (min-width: 768px) 220px, 160px"
                                className="size-full object-cover"
                                data-reveal-image
                            />
                        </Link>
                    </div>
                </div>
            </div>
        </div>
    );
}
