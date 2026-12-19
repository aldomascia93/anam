'use client';

import { useGSAP } from '@gsap/react';
import Link from 'next/link';
import type { Route } from 'next';
import { useRef } from 'react';

import { Glare } from '@/components/blocks/Glare';
import { VideoModal } from '@/components/blocks/VideoModal';
import { usePreloader } from '@/components/providers/PreloaderProvider';
import { Plus } from '@/components/ui/Plus';
import { Video } from '@/components/ui/Video';
import { general } from '@/data/general';
import { home1 } from '@/data/home1';
import { initSectionScrollShift } from '@/lib/animations';
import { gsap, SplitText, registerGsap } from '@/lib/gsap';
import { splitTextIntoChars, splitTextIntoLines } from '@/lib/splitText';

const CONFIG = {
    delay: 0.5,
};

/** Hero della home: titolo animato, video e CTA "Prenota una lezione di prova". */
export function Hero() {
    const rootRef = useRef<HTMLElement>(null);
    const { intro } = usePreloader();

    useGSAP(
        () => {
            registerGsap();

            const hero = rootRef.current;

            if (!hero) return;

            const header = document.querySelector<HTMLElement>('[data-header]');
            const bg = hero.querySelector<HTMLElement>('[data-bg-video]');
            const info = hero.querySelector<HTMLElement>('[data-info]');
            const line = hero.querySelector<HTMLElement>('[data-line]');
            const el = hero.querySelector<HTMLElement>('[data-el]');
            const titleWrap = hero.querySelector<HTMLElement>('[data-title-wrap]');
            const title = hero.querySelector<HTMLElement>('[data-title]');
            const title2 = hero.querySelector<HTMLElement>('[data-title-2]');
            const text = hero.querySelector<HTMLElement>('[data-text]');
            const button = hero.querySelector<HTMLElement>('[data-button]');
            const shift = hero.querySelector<HTMLElement>('[data-section-shift]');

            if (!title || !title2 || !text) return;

            const disposeShift = shift ? initSectionScrollShift(shift) : null;

            const splits: SplitText[] = [];
            const titleSplit = splitTextIntoChars(title);
            const title2Split = splitTextIntoChars(title2);
            const textSplit = splitTextIntoLines(text);

            splits.push(titleSplit, title2Split, textSplit);

            const titleItems = titleSplit.chars;
            const title2Items = title2Split.chars;
            const textItems = textSplit.lines;

            gsap.set(header, { opacity: 0, y: '12px' });
            gsap.set(el, { y: '100%' });
            gsap.set(line, { scaleX: 0, transformOrigin: 'left' });
            gsap.set(button, { opacity: 0, y: '12px' });
            gsap.set(info, { opacity: 0, y: '12px' });

            let timeline: gsap.core.Timeline | null = null;
            let cancelled = false;

            const titleTimeline = () => {
                return gsap
                    .timeline()
                    .fromTo(
                        titleItems,
                        { y: '100%' },
                        {
                            y: '0%',
                            duration: 0.8,
                            stagger: 0.045,
                            ease: 'expo.out',
                        },
                    )
                    .fromTo(
                        title2Items,
                        { y: '100%' },
                        {
                            y: '0%',
                            duration: 0.8,
                            stagger: 0.045,
                            ease: 'expo.out',
                        },
                        '<+0.1',
                    )
                    .fromTo(
                        titleWrap,
                        {
                            y: '-40%',
                            scale: 1.3,
                            rotateZ: '2deg',
                        },
                        {
                            y: '0%',
                            rotateZ: '0deg',
                            scale: 1.0,
                            duration: 1.1,
                            ease: 'power4.inOut',
                        },
                        '<',
                    )
                    .fromTo(
                        bg,
                        {
                            scale: 1.3,
                            opacity: 0,
                        },
                        {
                            scale: 1.0,
                            opacity: 1,
                            duration: 0.9,
                            ease: 'power4.out',
                        },
                        '>-=0.6',
                    );
            };

            const contentTimeline = () => {
                const anim = {
                    opacity: 1,
                    y: '0px',
                    duration: 0.8,
                    ease: 'power4.out',
                };

                return gsap
                    .timeline()
                    .to(line, {
                        scaleX: 1,
                        duration: 0.8,
                        ease: 'expo.inOut',
                    })
                    .to(header, anim, '<+=0.4')
                    .to(info, anim, '<+=0.1')
                    .fromTo(
                        textItems,
                        { y: '100%' },
                        {
                            y: '0%',
                            duration: 0.8,
                            stagger: 0.05,
                            ease: 'power4.out',
                        },
                        '<',
                    )
                    .to(el, anim, '<+=0.1')
                    .to(button, anim, '<');
            };

            void intro.then(() => {
                if (cancelled) return;

                timeline = gsap.timeline({ delay: CONFIG.delay });

                timeline.add(titleTimeline()).add(contentTimeline(), '<+0.2');
            });

            return () => {
                cancelled = true;
                timeline?.kill();
                disposeShift?.();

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
            className="dark overflow-clip relative z-0 bg-dark-2"
            data-hero-type-1
            data-header-theme="dark"
        >
            <Glare className="top-0 left-0 -translate-y-1/2 -translate-x-3/12" />

            <div className="absolute inset-0 -z-1" data-bg-video aria-hidden="true">
                <Video
                    eager
                    autoPlay
                    muted
                    playsInline
                    loop
                    src={home1.hero.bgVideo}
                    className="size-full object-cover"
                />
                {/* Velo scuro: tiene leggibili testo e titolo sopra il video. */}
                <div className="absolute inset-0 bg-linear-to-b from-dark-2/75 via-dark-2/35 to-dark-2/80" />
            </div>

            <div className="md:h-screen md:min-h-screen flex flex-col pt-(--header-height) pb-8 md:pb-(--header-x)">
                <div className="h-px w-full bg-line-1 mb-6 lg:mb-8" data-line />

                <div
                    className="relative h-full"
                    data-module="section-shift"
                    data-section-shift
                    data-y-percent="30"
                    data-start="bottom bottom"
                >
                    <div className="lg:container flex flex-col h-full max-lg:px-(--header-x)">
                        <div className="lg:absolute top-0 left-(--header-x)" data-info>
                            <div className="flex flex-col gap-y-2 text-14 leading-100 font-medium">
                                <a href={`mailto:${general.email}`}>{general.email}</a>

                                <div>{home1.hero.location}</div>
                            </div>
                        </div>

                        <div className="overflow-clip absolute max-lg:top-0 lg:bottom-0 lg:left-(--header-x) max-lg:right-(--header-x) md:max-lg:hidden">
                            <Plus size="xs" line="md" color="text-content-base" data-el />
                        </div>

                        <div className="grid-main h-full max-lg:mt-6">
                            <div className="col-span-full lg:col-[4/-1] h-full">
                                <div className="flex flex-col lg:justify-between h-full">
                                    <p className="max-w-[34ch] leading-140 font-medium" data-text>
                                        {home1.hero.text}
                                    </p>

                                    <div
                                        className="lg:absolute bottom-0 right-(--header-x) max-lg:mt-6"
                                        data-button
                                    >
                                        <div className="flex flex-wrap lg:flex-col lg:items-end gap-2" data-video-section>
                                            <Link
                                                href={home1.hero.ctaHref as Route}
                                                className="button -sm -solid -button-type-1"
                                            >
                                                {home1.hero.cta}
                                                <span className="size-1.5 rounded-full bg-current" />
                                            </Link>

                                            <button
                                                type="button"
                                                className="button -sm -outline -button-type-1"
                                                data-video-open
                                            >
                                                <span
                                                    aria-hidden="true"
                                                    className="size-2.5 bg-current [clip-path:polygon(15%_0%,15%_100%,100%_50%)]"
                                                />
                                                {home1.hero.playLabel}
                                            </button>

                                            <VideoModal type="youtube" src={home1.hero.videoId} />
                                        </div>
                                    </div>

                                    <div className="origin-bottom-left mt-40 md:mt-auto" data-title-wrap>
                                        <h1 className="sr-only">{home1.hero.title.sr}</h1>

                                        <div
                                            aria-hidden="true"
                                            className="text-80 md:text-140 xl:text-[15vw] 2xl:text-[13vw] leading-85 lg:leading-77 -tracking-4 font-semibold"
                                        >
                                            <div className="lg:ml-[-0.6em]" data-title>
                                                {home1.hero.title.first}
                                            </div>

                                            <div className="relative inline-flex">
                                                <div
                                                    className="mt-[0.1em] lg:mt-[0.05em] lg:ml-[-0.07em]"
                                                    data-title-2
                                                >
                                                    {home1.hero.title.second}
                                                    {home1.hero.title.mark ? (
                                                        <div className="absolute top-[0.1em] lg:top-[-0.25em] left-full text-[0.5em] leading-100 font-semibold">
                                                            {home1.hero.title.mark}
                                                        </div>
                                                    ) : null}
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
