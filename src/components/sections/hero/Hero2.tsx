'use client';

import { useGSAP } from '@gsap/react';
import Link from 'next/link';
import type { Route } from 'next';
import { useRef } from 'react';

import { Glare } from '@/components/blocks/Glare';
import { usePreloader } from '@/components/providers/PreloaderProvider';
import { Image } from '@/components/ui/Image';
import { home2 } from '@/data/home2';
import { projectsBase } from '@/data/projects';
import { cn } from '@/lib/cn';
import { gsap, type SplitText, registerGsap } from '@/lib/gsap';
import { routes } from '@/lib/routes';
import { splitTextIntoLines } from '@/lib/splitText';

const CONFIG = {
    elementsDuration: 1.0,
    elementsEase: 'power4.out',
    delay: 0.5,
};

const rotations = ['-rotate-12', 'rotate-6', '-rotate-4'];

const images = projectsBase
    .slice(0, 3)
    .reverse()
    .map((project, index) => ({
        ...project,
        imgClass: rotations[index],
    }));

/** Port of `sections/hero/Hero2.astro` + `modules/hero/Hero2.js`. */
export function Hero2() {
    const rootRef = useRef<HTMLElement>(null);
    const { intro } = usePreloader();

    useGSAP(
        () => {
            registerGsap();

            const hero = rootRef.current;

            if (!hero) return;

            const header = document.querySelector<HTMLElement>('[data-header]');
            const glare = hero.querySelector<HTMLElement>('[data-glare]');
            const titles = Array.from(hero.querySelectorAll<HTMLElement>('[data-title]'));
            const text = hero.querySelector<HTMLElement>('[data-text]');
            const info = hero.querySelector<HTMLElement>('[data-info]');
            const media = hero.querySelectorAll<HTMLElement>('[data-image]');

            if (!titles.length || !text || !info) return;

            const splits: SplitText[] = titles.map((title) => splitTextIntoLines(title));
            const titleLines = splits.flatMap((split) => split.lines);

            if (header) gsap.set(header, { opacity: 0, y: '48px' });
            if (glare) gsap.set(glare, { opacity: 0, y: '48px' });

            gsap.set(titleLines, { y: '100%' });
            gsap.set(media, { clipPath: 'inset(50% 50% 50% 50% round 24px)' });
            gsap.set(text, { opacity: 0, y: '48px' });
            gsap.set(info, { opacity: 0, y: '48px' });

            let timeline: gsap.core.Timeline | null = null;
            let cancelled = false;

            const animation = {
                opacity: 1,
                y: '0px',
                duration: CONFIG.elementsDuration,
                ease: CONFIG.elementsEase,
            };

            void intro.then(() => {
                if (cancelled) return;

                timeline = gsap
                    .timeline({ delay: CONFIG.delay })
                    .fromTo(
                        media,
                        {
                            clipPath: 'inset(50% 50% 50% 50% round 24px)',
                            y: '300px',
                        },
                        {
                            clipPath: 'inset(0% 0% 0% 0% round 24px)',
                            y: '0px',
                            duration: 1.4,
                            stagger: 0.2,
                            ease: 'expo.out',
                        },
                    )
                    .to(
                        titleLines,
                        {
                            y: '0%',
                            duration: 1.4,
                            stagger: 0.08,
                            ease: 'expo.out',
                        },
                        '>-=1.2',
                    )
                    .to(text, animation, '<+=0.1')
                    .to(info, animation, '<');

                if (header) timeline.to(header, animation, '<+=0.3');
                if (glare) timeline.to(glare, animation, '<+=0.2');
            });

            return () => {
                cancelled = true;
                timeline?.kill();

                splits.forEach((split) => {
                    if (split.elements?.[0]?.isConnected) {
                        split.revert();
                    }
                });
            };
        },
        { scope: rootRef, dependencies: [intro], revertOnUpdate: true },
    );

    return (
        <section
            ref={rootRef}
            className="overflow-clip relative z-0 md:h-screen px-(--header-x)"
            data-hero-2
        >
            <Glare
                className="top-0 left-0 -translate-y-1/2 translate-x-1/12 -z-1"
                data-glare
            />

            <div className="relative z-0 flex flex-col justify-between h-full pb-4 md:pb-0">
                <div className="max-lg:relative max-md:pt-20 max-lg:size-full max-lg:h-screen">
                    <div className="md:absolute-center w-full max-md:size-full xl:pt-10 pb-8 md:pb-20">
                        <h1 className="flex flex-col lg:flex-row justify-between size-full text-[15.5vw] sm:text-[9.5vw] md:text-[6.5vw] lg:text-[6vw] xl:text-[7.2vw] 2xl:text-[7vw] leading-90 -tracking-3 uppercase font-medium">
                            <span data-title>
                                Purpose
                                <br />
                                driven
                            </span>

                            <span className="text-right mt-[1em]" data-title>
                                future
                                <br />
                                focused
                            </span>
                        </h1>
                    </div>

                    <div className="absolute inset-0 z-1 flex justify-center items-center max-sm:pt-12 md:mb-15 xl:mb-10">
                        <div className="hover-imageCards absolute w-[27vh] sm:w-[max(26vw,26vh)] md:w-[20vw] xl:w-[15vw] aspect-2/3">
                            {images.map((image, index) => (
                                <div
                                    key={image.title}
                                    className={cn(
                                        'hover-imageCards__item absolute size-full',
                                        index === 2 && 'md:translate-y-8',
                                    )}
                                >
                                    <Image
                                        data-image
                                        src={image.img.portrait}
                                        alt={image.alt}
                                        loading="eager"
                                        sizes="(min-width: 1280px) 15vw, (min-width: 768px) 20vw, 27vw"
                                        className={cn(
                                            'size-full object-cover rounded-24',
                                            image.imgClass,
                                        )}
                                    />
                                </div>
                            ))}

                            <Link
                                href={routes.projectsGridAsymmetric as Route}
                                className="absolute inset-0 z-1"
                                aria-label={home2.hero.linkLabel}
                            />
                        </div>
                    </div>
                </div>

                <div className="md:absolute bottom-(--header-x) w-full max-md:mt-10">
                    <div className="flex flex-wrap max-sm:flex-col-reverse justify-between sm:items-end gap-3 shrink-0">
                        <p className="max-w-[40ch]" data-text>
                            {home2.hero.text}
                        </p>

                        <div className="text-12 sm:text-16 md:text-20 -tracking-2" data-info>
                            {home2.hero.years}
                        </div>
                    </div>
                </div>

                <div className="absolute bottom-(--header-x) sm:left-1/2 max-sm:right-0 sm:-translate-x-1/2">
                    <div className="size-1.5 rounded-full bg-surface-3" aria-hidden="true" />
                </div>
            </div>
        </section>
    );
}
