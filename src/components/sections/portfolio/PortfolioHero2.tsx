'use client';

import { useGSAP } from '@gsap/react';
import { useRef } from 'react';

import { Marquee } from '@/components/blocks/Marquee';
import { SectionShift } from '@/components/sections/common/SectionShift';
import { usePreloader } from '@/components/providers/PreloaderProvider';
import { Image } from '@/components/ui/Image';
import type { Project } from '@/data/projects';
import { gsap, registerGsap } from '@/lib/gsap';

const CONFIG = {
    elementsDuration: 1.0,
    elementsEase: 'power4.out',
    delay: 0.5,
};

export type PortfolioHero2Props = {
    project: Project;
    timeline: string;
    labels: {
        timeline: string;
        client: string;
        date: string;
    };
};

/** Port of `sections/hero/PortfolioHero2` markup + `modules/hero/PortfolioHero2.js`. */
export function PortfolioHero2({ project, timeline, labels }: PortfolioHero2Props) {
    const rootRef = useRef<HTMLDivElement>(null);
    const { intro } = usePreloader();

    useGSAP(
        () => {
            registerGsap();

            const hero = rootRef.current;

            if (!hero) return;

            const header = document.querySelector<HTMLElement>('[data-header]');
            const imageWrap = hero.querySelector<HTMLElement>('[data-image-wrap]');
            const subtitle = hero.querySelector<HTMLElement>('[data-subtitle]');
            const title = hero.querySelector<HTMLElement>('[data-title]');
            const info = hero.querySelector<HTMLElement>('[data-info]');

            if (!title) return;

            gsap.set(header, { opacity: 0, y: '24px' });
            gsap.set(subtitle, { opacity: 0, y: '24px' });
            gsap.set(info, { opacity: 0, y: '24px' });
            gsap.set(imageWrap, { opacity: 0, scale: 1.4 });
            gsap.set(title, { y: '100%' });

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
                    .to(imageWrap, {
                        scale: 1,
                        opacity: 1,
                        duration: 1.4,
                        ease: 'power4.inOut',
                    })
                    .to(
                        title,
                        {
                            y: '0%',
                            duration: 1.0,
                            ease: 'power4.out',
                        },
                        '<+=0.6',
                    )
                    .to(header, anim, '<+=0.1')
                    .to(subtitle, anim, '<+=0.1')
                    .to(info, anim, '<+=0.1');
            });

            return () => {
                cancelled = true;
                timelineRef?.kill();
            };
        },
        { scope: rootRef, dependencies: [intro], revertOnUpdate: true },
    );

    const fields = [
        { label: labels.timeline, value: timeline },
        { label: labels.client, value: project.client },
        { label: labels.date, value: project.year },
    ];

    return (
        <div ref={rootRef} className="bg-dark-2">
            <SectionShift
                className="overflow-clip relative z-0 h-lvh sm:pt-60 md:pt-8 sm:pb-25"
                data-portfolio-hero-2
                data-start="bottom bottom"
            >
                <div className="absolute inset-0 -z-1" data-image-wrap>
                    <div className="relative size-full">
                        <Image
                            src={project.img.wide}
                            alt={project.alt}
                            sizes="100vw"
                            className="size-full object-cover"
                        />
                    </div>

                    <div className="absolute inset-0 bg-black/20" />
                </div>

                <div className="dark container sm:max-w-full h-full sm:px-0">
                    <div className="flex flex-col justify-center h-full text-center">
                        <div className="text-12 uppercase tracking-2 mb-15" data-subtitle>
                            {project.shortText}
                        </div>

                        <div className="overflow-clip max-sm:-mx-5">
                            <Marquee delimeter="dot" text={project.title} data-title />
                        </div>

                        <div
                            className="sm:absolute bottom-12 left-1/2 flex max-sm:flex-col justify-center items-center gap-4 sm:gap-8 mt-20 sm:-translate-x-1/2"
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
            </SectionShift>
        </div>
    );
}
