'use client';

import { useGSAP } from '@gsap/react';
import { useRef } from 'react';

import { Glare } from '@/components/blocks/Glare';
import { Parallax } from '@/components/blocks/Parallax';
import { usePreloader } from '@/components/providers/PreloaderProvider';
import { Image } from '@/components/ui/Image';
import type { Project } from '@/data/projects';
import { gsap, type SplitText, registerGsap } from '@/lib/gsap';
import { splitTextIntoChars } from '@/lib/splitText';

const CONFIG = {
    elementsDuration: 1.0,
    elementsEase: 'power4.out',
    delay: 0.5,
};

export type PortfolioHero1Props = {
    project: Project;
    timeline: string;
    labels: {
        timeline: string;
        client: string;
        year: string;
    };
};

/** Port of `sections/hero/PortfolioHero1` markup + `modules/hero/PortfolioHero1.js`. */
export function PortfolioHero1({ project, timeline, labels }: PortfolioHero1Props) {
    const rootRef = useRef<HTMLElement>(null);
    const { intro } = usePreloader();

    useGSAP(
        () => {
            registerGsap();

            const hero = rootRef.current;

            if (!hero) return;

            const header = document.querySelector<HTMLElement>('[data-header]');
            const glare = hero.querySelector<HTMLElement>('[data-glare]');
            const subtitle = hero.querySelector<HTMLElement>('[data-subtitle]');
            const title = hero.querySelector<HTMLElement>('[data-title]');
            const year = hero.querySelector<HTMLElement>('[data-year]');
            const info = hero.querySelector<HTMLElement>('[data-info]');
            const imageWrap = hero.querySelector<HTMLElement>('[data-image-wrap]');

            if (!title) return;

            const split: SplitText = splitTextIntoChars(title);
            const titleItems = split.chars;

            gsap.set(header, { opacity: 0, y: '32px' });
            gsap.set(glare, { opacity: 0, y: '32px' });
            gsap.set(subtitle, { opacity: 0, y: '32px' });
            gsap.set(titleItems, { y: '1em' });
            gsap.set(year, { opacity: 0, y: '32px' });
            gsap.set(info, { opacity: 0, y: '32px' });
            gsap.set(imageWrap, { opacity: 0, y: '32px' });

            let timelineRef: gsap.core.Timeline | null = null;
            let cancelled = false;

            const anim = {
                opacity: 1,
                y: '0px',
                duration: CONFIG.elementsDuration,
                ease: CONFIG.elementsEase,
            };

            void intro.then(() => {
                if (cancelled) return;

                timelineRef = gsap
                    .timeline({ delay: CONFIG.delay })
                    .to(subtitle, anim)
                    .fromTo(
                        titleItems,
                        { y: '1.1em', rotateY: '-120deg' },
                        {
                            rotateY: '0deg',
                            y: '0em',
                            duration: 1.0,
                            stagger: 0.025,
                            ease: 'expo.out',
                        },
                        '<+=0.1',
                    )
                    .to(year, anim, '>-=0.9')
                    .to(info, anim, '<+=0.2')
                    .to(imageWrap, anim, '<+=0.2')
                    .to(header, anim, '<+=0.2')
                    .to(glare, anim, '<');
            });

            return () => {
                cancelled = true;
                timelineRef?.kill();

                if (split.elements?.[0]?.isConnected) {
                    split.revert();
                }
            };
        },
        { scope: rootRef, dependencies: [intro], revertOnUpdate: true },
    );

    const fields = [
        { label: labels.timeline, value: timeline },
        { label: labels.client, value: project.client },
        { label: labels.year, value: project.year },
    ];

    return (
        <section
            ref={rootRef}
            className="overflow-clip relative z-0 pt-40 md:pt-40 lg:pt-60"
            data-portfolio-hero-1
        >
            <Glare className="top-0 right-0 -translate-y-1/2 translate-x-3/12" data-glare />

            <div className="container">
                <div className="grid-main">
                    <div className="col-span-full text-center">
                        <div
                            className="text-10 md:text-12 uppercase tracking-2 mb-10 lg:mb-15"
                            data-subtitle
                        >
                            {project.shortText}
                        </div>

                        <h1
                            className="text-52 sm:text-80 lg:text-100 xl:text-160 leading-90 -tracking-4 font-medium"
                            data-title
                        >
                            {project.title}
                        </h1>

                        <div
                            className="size-1.5 lg:size-2 rounded-full bg-surface-3 mt-6 md:mt-25 mx-auto"
                            data-year
                        />

                        <div
                            className="flex flex-wrap justify-center items-center gap-4 md:gap-8 mt-25 md:mt-45"
                            data-info
                        >
                            {fields.map((field) => (
                                <div
                                    key={field.label}
                                    className="flex items-center gap-2 text-12 leading-100 tracking-2 font-medium uppercase"
                                >
                                    <div className="text-content-1">{field.label}</div>
                                    <div>{field.value}</div>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </div>

            <div className="px-2 mt-10 md:mt-15">
                <Parallax
                    className="overflow-hidden relative w-full aspect-1/1 sm:aspect-16/9 lg:aspect-16/8 rounded-20 md:rounded-32"
                    factor={0.2}
                    data-image-wrap
                >
                    <Image
                        src={project.img.wide}
                        alt={project.alt}
                        loading="eager"
                        sizes="100vw"
                        className="size-full object-cover"
                    />
                </Parallax>
            </div>
        </section>
    );
}
