'use client';

import { useGSAP } from '@gsap/react';
import Link from 'next/link';
import type { Route } from 'next';
import { useRef } from 'react';

import { Marquee } from '@/components/blocks/Marquee';
import { ArtImage } from '@/components/ui/ArtImage';
import { Image } from '@/components/ui/Image';
import type { Project } from '@/data/projects';
import { cn } from '@/lib/cn';
import { gsap, ScrollTrigger, type SplitText, registerGsap } from '@/lib/gsap';
import { splitTextIntoLines } from '@/lib/splitText';

export type PortfolioScroll2Props = {
    items: readonly Project[];
    titleTag?: 'h2' | 'h3';
};

const portfolioAnim = [
    { direction: 'right', speed: '40', index: 0 },
    { direction: 'left', speed: '80', index: 1 },
    { direction: 'right', speed: '40', index: 2 },
    { direction: 'right', speed: '80', index: 3 },
    { direction: 'left', speed: '40', index: 0 },
] as const;

const introClasses = ['-rotate-14', 'rotate-12 translate-y-[20px]'];

/** `"<0.7"` in the reference `buildSlides()` callback. */
const CONTENT_SWITCH_OFFSET = 0.7;

type ContentEntry = {
    item: HTMLElement;
    info: HTMLElement | null;
    title: HTMLElement | null;
    text: HTMLElement | null;
    tags: HTMLElement | null;
    els: HTMLElement | null;
    tween: gsap.core.Animation | null;
};

/**
 * Pinned project sequence. Port of `layouts/sequences/sequence2` +
 * `sections/scroll/PortfolioScrollSection_2.astro` + `modules/scroll/PortfolioScroll2.js`.
 *
 * The reference switched the visible content from timeline callbacks. Scrubbing
 * jumps over several callbacks at once (anchor links, fast wheel), which left
 * multiple items visible, so the active item is derived from the timeline time
 * instead — the state is always deterministic.
 */
export function PortfolioScroll2({ items, titleTag: TitleTag = 'h3' }: PortfolioScroll2Props) {
    const rootRef = useRef<HTMLElement>(null);

    useGSAP(
        () => {
            registerGsap();

            const root = rootRef.current;

            if (!root || items.length < 3) return;

            const marquees = Array.from(root.querySelectorAll<HTMLElement>('[data-intro-marquee]'));
            const thirdCard = root.querySelector<HTMLElement>('[data-third-card]');
            const introImages = [
                ...Array.from(root.querySelectorAll<HTMLElement>('[data-intro-image]')),
                ...(thirdCard ? [thirdCard] : []),
            ];

            const bgs = Array.from(root.querySelectorAll<HTMLElement>('[data-bg]'));
            const images = Array.from(root.querySelectorAll<HTMLElement>('[data-image]'));
            const marqueeReveal = root.querySelector<HTMLElement>('[data-marquee-reveal]');

            const splits: SplitText[] = [];

            const contents: ContentEntry[] = Array.from(
                root.querySelectorAll<HTMLElement>('[data-content]'),
            ).map((item) => {
                const title = item.querySelector<HTMLElement>('[data-title]');

                if (title) {
                    splits.push(splitTextIntoLines(title));
                }

                return {
                    item,
                    info: item.querySelector<HTMLElement>('[data-info]'),
                    title,
                    text: item.querySelector<HTMLElement>('[data-text]'),
                    tags: item.querySelector<HTMLElement>('[data-tags]'),
                    els: item.querySelector<HTMLElement>('[data-el]'),
                    tween: null,
                };
            });

            let contentStartTime = 0;
            let activeIndex = -1;

            const timeline = gsap.timeline({ defaults: { ease: 'none' } });
            const slideStarts: number[] = [];

            let scrollTrigger: ScrollTrigger | null = null;

            const titleLines = (entry: ContentEntry) =>
                entry.title
                    ? Array.from(entry.title.querySelectorAll<HTMLElement>(':scope .line-inner'))
                    : [];

            const prepareElements = () => {
                gsap.set(bgs.slice(1), { clipPath: 'inset(100% 0% 0% 0%)' });
                gsap.set(images, { scale: 1.4 });
                gsap.set(
                    contents.flatMap((entry) => [entry.text, entry.info, entry.tags, entry.els]),
                    { opacity: 0 },
                );

                if (marqueeReveal) {
                    gsap.set(marqueeReveal, { opacity: 0, y: '24px' });
                }

                gsap.set(root.querySelectorAll('.line-inner'), { y: '100%' });
            };

            const animateOut = (entry: ContentEntry, direction: number) => {
                entry.tween?.kill();

                const offset = 24 * direction;

                entry.tween = gsap
                    .timeline()
                    .to(entry.info, {
                        y: `${-offset}px`,
                        opacity: 0,
                        duration: 0.4,
                        delay: -0.2,
                        ease: 'power3.in',
                    })
                    .to(
                        entry.text,
                        { y: `${-offset}px`, opacity: 0, duration: 0.4, ease: 'power3.in' },
                        '<',
                    )
                    .to(
                        entry.els,
                        { y: `${-offset}px`, opacity: 0, duration: 0.4, ease: 'power3.in' },
                        '<',
                    )
                    .to(
                        entry.tags,
                        { y: `${-offset}px`, opacity: 0, duration: 0.4, ease: 'power3.in' },
                        '<',
                    )
                    .to(
                        titleLines(entry),
                        {
                            y: `${-100 * direction}%`,
                            duration: 0.4,
                            stagger: 0.04 * direction,
                            ease: 'power3.in',
                        },
                        0,
                    );
            };

            const animateIn = (entry: ContentEntry, direction: number) => {
                entry.tween?.kill();

                const offset = 24 * direction;

                entry.tween = gsap
                    .timeline()
                    .fromTo(
                        entry.info,
                        { y: `${offset}px`, opacity: 0 },
                        {
                            y: '0px',
                            opacity: 1,
                            duration: 0.8,
                            delay: 0.5,
                            ease: 'power3.out',
                        },
                    )
                    .fromTo(
                        entry.text,
                        { y: `${offset}px`, opacity: 0 },
                        { y: '0px', opacity: 1, duration: 0.8, ease: 'power3.out' },
                        '<-=0.1',
                    )
                    .fromTo(
                        entry.els,
                        { y: `${offset}px`, opacity: 0 },
                        { y: '0px', opacity: 1, duration: 0.8, ease: 'power3.out' },
                        '<-=0.1',
                    )
                    .fromTo(
                        entry.tags,
                        { y: `${offset}px`, opacity: 0 },
                        { y: '0px', opacity: 1, duration: 0.8, ease: 'power3.out' },
                        '<-=0.1',
                    )
                    .fromTo(
                        titleLines(entry),
                        { y: `${100 * direction}%` },
                        {
                            y: '0%',
                            duration: 0.8,
                            stagger: 0.04 * direction,
                            ease: 'power3.out',
                        },
                        '<-=0.1',
                    );
            };

            const setContentState = (index: number) => {
                contents.forEach((entry, i) => {
                    const isActive = i === index;

                    entry.tween?.kill();

                    gsap.set(entry.text, {
                        y: isActive ? '0px' : '32px',
                        opacity: isActive ? 1 : 0,
                    });
                    gsap.set(entry.els, {
                        y: isActive ? '0px' : '32px',
                        opacity: isActive ? 1 : 0,
                    });
                    gsap.set(entry.tags, {
                        y: isActive ? '0px' : '32px',
                        opacity: isActive ? 1 : 0,
                    });
                    gsap.set(titleLines(entry), { y: isActive ? '0%' : '100%' });
                });
            };

            const syncContent = (index: number, direction: number, animate: boolean) => {
                if (index === activeIndex) return;

                const previous = activeIndex;

                activeIndex = index;

                if (!animate) {
                    setContentState(index);

                    return;
                }

                if (previous >= 0 && contents[previous]) {
                    animateOut(contents[previous], direction);
                }

                if (index >= 0 && contents[index]) {
                    animateIn(contents[index], direction);
                }
            };

            const contentIndexAt = (time: number) => {
                if (time < contentStartTime) return -1;

                let index = 0;

                slideStarts.forEach((start) => {
                    // The reference places its content callback 0.7s into the
                    // slide clip (`"<0.7"`), not at the slide start.
                    if (time >= start + CONTENT_SWITCH_OFFSET) index += 1;
                });

                return Math.min(index, contents.length - 1);
            };

            const buildIntro = () => {
                gsap.set(introImages, {
                    y: '400px',
                    clipPath: 'inset(50% round 48px)',
                });

                timeline
                    .fromTo(
                        introImages.slice(0, 2),
                        { y: '400px', clipPath: 'inset(50% round 24px)' },
                        {
                            y: '0px',
                            clipPath: 'inset(0% round 24px)',
                            stagger: 0.6,
                            duration: 1.4,
                            ease: 'power3.inOut',
                        },
                    )
                    .fromTo(
                        introImages[2],
                        { y: '400px', clipPath: 'inset(50% round 48px)' },
                        {
                            y: '0px',
                            width: '100vw',
                            height: '100vh',
                            clipPath: 'inset(0% round 0px)',
                            rotate: 0,
                            duration: 2.2,
                            ease: 'power3.inOut',
                        },
                        '<+=1.0',
                    );

                contentStartTime = Math.max(0, timeline.duration() - 0.8);

                if (marqueeReveal) {
                    timeline.to(
                        marqueeReveal,
                        { y: '0px', opacity: 1, duration: 0.6, ease: 'power3.out' },
                        contentStartTime,
                    );
                }
            };

            const buildSlides = (index: number) => {
                slideStarts.push(timeline.duration());
                timeline.addLabel(`slide-${index}`);

                const getEasing = (slideIndex: number) =>
                    slideIndex === bgs.length - 2 ? 'sine.in' : 'sine.inOut';

                timeline
                    .fromTo(
                        images[index],
                        { y: '0%' },
                        { y: '-30%', duration: 1.2, ease: getEasing(index) },
                    )
                    .fromTo(
                        images[index + 1],
                        { y: '30%' },
                        { y: '0%', duration: 1.2, ease: getEasing(index) },
                        '<',
                    )
                    .to(
                        bgs[index + 1],
                        {
                            clipPath: 'inset(0% 0% 0% 0%)',
                            duration: 1.2,
                            ease: getEasing(index),
                        },
                        '<',
                    );
            };

            const createMarqueeTimeline = (element: HTMLElement) => {
                const marqueeTimeline = gsap.timeline({ defaults: { ease: 'none' } });

                gsap.set(element, { y: '-100%' });

                marqueeTimeline.to(element, { y: '0%', ease: 'power3.out' });

                ScrollTrigger.create({
                    animation: marqueeTimeline,
                    trigger: element,
                    start: 'top top+=80%',
                    end: '+=160%',
                    scrub: 0.4,
                });
            };

            prepareElements();

            marquees.forEach((element) => createMarqueeTimeline(element));

            buildIntro();

            bgs.forEach((_, index) => {
                if (index < bgs.length - 1) {
                    buildSlides(index);
                }
            });

            gsap.set(root, { height: `${timeline.duration() * 100}vh` });

            scrollTrigger = ScrollTrigger.create({
                animation: timeline,
                trigger: root,
                start: 'top top+=50%',
                end: 'bottom bottom',
                scrub: true,
                invalidateOnRefresh: true,
                onUpdate: (self) => {
                    syncContent(contentIndexAt(timeline.time()), self.direction || 1, true);
                },
                onRefresh: () => {
                    syncContent(contentIndexAt(timeline.time()), 1, false);
                },
            });

            scrollTrigger.refresh();

            return () => {
                scrollTrigger?.kill();
                timeline.kill();

                contents.forEach((entry) => entry.tween?.kill());

                splits.forEach((split) => {
                    if (split.elements?.[0]?.isConnected) {
                        split.revert();
                    }
                });
            };
        },
        { scope: rootRef },
    );

    return (
        <section
            ref={rootRef}
            className="oveflow-clip isolate"
            data-module="scroll-type-2"
            data-scroll-section-type-2
        >
            <div className="sticky top-0">
                <div className="overflow-clip relative h-screen size-full">
                    <div className="absolute inset-0 flex flex-col justify-center space-y-[-2vh]">
                        {portfolioAnim.map((entry, index) => {
                            const project = items[entry.index] ?? items[0];

                            return (
                                <div key={index} className="overflow-clip opacity-6">
                                    <Marquee
                                        variant="fullScreenStack"
                                        data-direction={entry.direction}
                                        data-speed={entry.speed}
                                        text={project.title}
                                        data-intro-marquee
                                    />
                                </div>
                            );
                        })}
                    </div>

                    <div className="absolute-center flex justify-center items-center">
                        {[items[2] ?? items[0], items[1] ?? items[0]].map((project, index) => (
                            <div
                                key={project.title}
                                className={cn(
                                    'absolute overflow-clip w-[200px] md:w-[280px] aspect-2/3',
                                    introClasses[index],
                                )}
                                data-intro-image
                            >
                                <Image
                                    src={project.img.portrait}
                                    alt={project.alt}
                                    sizes="(min-width: 768px) 280px, 200px"
                                    className="size-full object-cover"
                                />
                            </div>
                        ))}
                    </div>

                    <div className="absolute-center">
                        <div
                            className="overflow-clip w-[200px] md:w-[280px] aspect-2/3 rotate-4 translate-y-[50px]"
                            data-third-card
                        >
                            <div className="dark absolute -inset-px grid *:col-1 *:row-1">
                                {items.map((project) => (
                                    <div key={project.title} className="isolate" data-bg>
                                        <div
                                            className="absolute top-1/2 left-0 z-0 w-full -translate-y-1/2"
                                            data-marquee-reveal
                                        >
                                            <Marquee
                                                variant="portfolioScroll2"
                                                className="opacity-6"
                                                delimeter="dot"
                                                text={project.title}
                                            />
                                        </div>

                                        <div className="absolute -inset-px -z-1" data-image>
                                            <ArtImage
                                                wide={project.img.wide}
                                                portrait={project.img.portrait}
                                                alt={project.alt}
                                                sizes="100vw"
                                                className="contrast-112 saturate-108 brigtness-106"
                                            />
                                        </div>

                                        <Link
                                            href={project.url as Route}
                                            className="absolute inset-0 z-1"
                                            aria-label={project.title}
                                        />
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>

                    <div className="dark absolute inset-0 grid *:col-1 *:row-1 pointer-events-none">
                        {items.map((project) => (
                            <div key={project.title} data-content>
                                <div className="container h-full pt-8 pb-8 md:pb-10">
                                    <div className="relative flex flex-col justify-center h-full">
                                        <div
                                            className="absolute top-0 md:top-1/2 left-0 w-full md:-translate-y-1/2 transition-transform duration-400 ease-(--ease-power3-inOut) max-md:[&.is-header-visible]:translate-y-10"
                                            data-corner
                                        >
                                            <div
                                                className="flex justify-between items-center"
                                                data-info
                                            >
                                                <div className="flex items-center gap-2 text-12 tracking-2 font-medium uppercase">
                                                    <div className="leading-100 text-white/60">
                                                        Client
                                                    </div>
                                                    <div className="leading-100">
                                                        {project.client}
                                                    </div>
                                                </div>

                                                <div className="flex items-center gap-2 text-12 tracking-2 font-medium uppercase">
                                                    <div className="leading-100 text-white/60">
                                                        Year
                                                    </div>
                                                    <div className="leading-100">
                                                        {project.year}
                                                    </div>
                                                </div>
                                            </div>
                                        </div>

                                        <div className="max-sm:pt-12">
                                            <TitleTag
                                                className="max-w-[12ch] text-center text-60 xl:text-100 leading-90 -tracking-3 font-medium mt-20 mx-auto"
                                                data-title
                                            >
                                                {project.title}
                                            </TitleTag>

                                            <div
                                                className="size-1.5 bg-surface-3 rounded-full mt-8 md:mt-10 lg:mt-15 mx-auto"
                                                data-el
                                            />
                                        </div>

                                        <div className="md:absolute top-5 left-1/2 md:-translate-x-1/2 max-md:mt-8">
                                            <div
                                                className="max-w-[24ch] text-center text-10 md:text-12 leading-130 font-medium mx-auto"
                                                data-text
                                            >
                                                {project.shortText}
                                            </div>
                                        </div>

                                        <div className="absolute bottom-0 w-full">
                                            <div
                                                className="flex flex-wrap justify-center gap-1 sm:gap-2 max-w-[32ch] mx-auto"
                                                data-tags
                                            >
                                                {project.tags.slice(0, 3).map((tag) => (
                                                    <div
                                                        key={tag}
                                                        className="text-10 md:text-12 leading-100 tracking-2 font-medium uppercase text-body-1"
                                                    >
                                                        {tag}
                                                    </div>
                                                ))}
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
}
