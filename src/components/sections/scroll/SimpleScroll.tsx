'use client';

import { useGSAP } from '@gsap/react';
import { useRef } from 'react';

import { Marquee } from '@/components/blocks/Marquee';
import { Button } from '@/components/ui/Button';
import { Image } from '@/components/ui/Image';
import { Video } from '@/components/ui/Video';
import { siteCopy } from '@/data/site';
import { gsap, ScrollTrigger, SplitText, registerGsap } from '@/lib/gsap';
import { gsapMedia, responsive } from '@/lib/media';
import { splitTextIntoLines } from '@/lib/splitText';
import { cn } from '@/lib/cn';
import type { RoutePath } from '@/lib/routes';
import type { DataAttributes } from '@/lib/types';

export type SimpleScrollData = {
    video?: string;
    img?: string;
    alt?: string;
    marqueeText?: string | string[];
    title?: readonly string[];
    button?: {
        label: string;
        href: RoutePath;
    };
};

export type SimpleScrollProps = DataAttributes & {
    className?: string;
    data?: SimpleScrollData;
};

const CLIP = {
    base: 'inset(30% 24% 30% 24% round 24px)',
    md: 'inset(24% 40% 24% 40% round 24px)',
};

const CARD_CLIP = {
    base: 'inset(30% 24% 30% 24% round 24px)',
    md: 'inset(24% 40% 24% 40% round 24px)',
};

const CONFIG = {
    scrollDistanceStep: 100,
    scrub: 0.6,
};

/** Port of `sections/scroll/SimpleScroll.astro` + `modules/scroll/ImageScrollScale.js`. */
export function SimpleScroll({ className, data = {}, ...props }: SimpleScrollProps) {
    const sectionRef = useRef<HTMLElement>(null);
    const rootRef = useRef<HTMLDivElement>(null);
    const button = data.button ?? siteCopy.simpleScroll.button;

    useGSAP(() => {
        registerGsap();

        const root = rootRef.current;

        if (!root) return;

        const trigger = root.querySelector<HTMLElement>('[data-trigger]');
        const item = root.querySelector<HTMLElement>('[data-item]');
        const itemInner = root.querySelector<HTMLElement>('[data-item-inner]');
        const itemMedia = root.querySelector<HTMLElement>('[data-item-media]');
        const title = root.querySelector<HTMLElement>('[data-title]');
        const content = root.querySelector<HTMLElement>('[data-content]');

        if (!trigger || !item || !itemInner || !itemMedia || !title || !content) return;

        const titleSplit: SplitText = splitTextIntoLines(title);
        const timeline = gsap.timeline({ defaults: { ease: 'none' } });

        const matchMedia = gsap.matchMedia();

        gsap.set(item, { clipPath: CLIP.base });

        // CardIntroScroll
        gsap.set(item, {
            x: 80,
            y: 120,
            rotationZ: -14,
            scale: 0.92,
            transformOrigin: 'center center',
        });

        gsap.set(itemInner, {
            rotationY: -12,
            rotationX: 6,
            transformOrigin: 'center center',
        });

        matchMedia.add(gsapMedia(), (mediaContext) => {
            const conditions = mediaContext.conditions as Record<string, boolean>;

            timeline
                .fromTo(
                    item,
                    { clipPath: 'inset(44% 48% 44% 48% round 24px)' },
                    {
                        x: 0,
                        y: 0,
                        rotationZ: -4,
                        clipPath: responsive(CARD_CLIP, conditions),
                        scale: 0.8,
                        duration: 0.8,
                    },
                )
                .fromTo(
                    itemInner,
                    { scale: 0.9 },
                    {
                        rotationY: 0,
                        rotationX: 0,
                        scale: 1,
                        duration: 0.8,
                    },
                    '<',
                );
        });

        matchMedia.add(gsapMedia(), (mediaContext) => {
            const conditions = mediaContext.conditions as Record<string, boolean>;

            timeline
                .fromTo(
                    item,
                    { clipPath: responsive(CLIP, conditions) },
                    {
                        clipPath: 'inset(0% 0% 0% 0% round 0px)',
                        yPercent: 0,
                        scale: 1,
                        rotationZ: 0,
                        duration: 1.4,
                    },
                )
                .fromTo(
                    itemMedia,
                    { yPercent: 20 },
                    {
                        scale: 1.2,
                        yPercent: 0,
                        duration: 1.4,
                    },
                    '<',
                )
                .to(itemMedia, {
                    scale: 1.4,
                    yPercent: -20,
                    duration: 1.4,
                })
                .fromTo(
                    title.querySelectorAll(':scope .line-inner'),
                    { y: '100%' },
                    {
                        y: '0%',
                        stagger: 0.16,
                        duration: 1.0,
                        ease: 'power3.out',
                    },
                    '<',
                )
                .fromTo(
                    content,
                    { y: '34px', opacity: 0 },
                    {
                        y: '0px',
                        opacity: 1,
                        duration: 0.8,
                        ease: 'power3.out',
                    },
                    '>-=0.7',
                );
        });

        const parent = root.parentElement;

        if (parent) {
            gsap.set(parent, {
                height: `${timeline.duration() * CONFIG.scrollDistanceStep - 35}vh`,
            });
        }

        ScrollTrigger.create({
            animation: timeline,
            trigger,
            endTrigger: root,
            start: 'top bottom',
            end: `+=${timeline.duration() * CONFIG.scrollDistanceStep}%`,
            scrub: CONFIG.scrub,
        });
        return () => {
            if (titleSplit.elements?.[0]?.isConnected) {
                titleSplit.revert();
            }
        };
    }, { scope: rootRef });

    return (
        <section ref={sectionRef} className={cn('overflow-clip', className)} {...props}>
            <div className="sticky top-0 z-0" data-module="image-scroll" data-image-scroll ref={rootRef}>
                <div
                    className="overflow-clip flex justify-center items-center w-full h-lvh"
                    data-trigger
                >
                    <div className="absolute left-0">
                        <Marquee variant="md" text={data.marqueeText} />
                    </div>

                    <div
                        className="overflow-clip relative size-full will-change-[clip-path,transform]"
                        data-item
                    >
                        <div className="size-full" data-item-inner>
                            {data.video ? (
                                <Video
                                    autoPlay
                                    muted
                                    playsInline
                                    loop
                                    src={data.video}
                                    className="size-full object-cover"
                                    data-item-media
                                />
                            ) : null}

                            {data.img ? (
                                <Image
                                    src={data.img}
                                    alt={data.alt ?? ''}
                                    sizes="100vw"
                                    className="size-full object-cover"
                                    data-item-media
                                />
                            ) : null}

                            <div className="absolute inset-0 z-1 bg-black/10" />
                        </div>
                    </div>

                    <div className="dark absolute inset-0 z-2 size-full" data-content-zone>
                        <div className="flex flex-col justify-center size-full pt-20 sm:pt-25">
                            <h2
                                data-split="lines"
                                className="text-center text-48 sm:text-60 lg:text-120 leading-100 lg:leading-90 mx-auto"
                                data-title
                            >
                                {data.title?.[0] ?? siteCopy.simpleScroll.lines[0]} <br />
                                {data.title?.[1] ?? siteCopy.simpleScroll.lines[1]}
                            </h2>

                            <div className="mx-auto mt-8 lg:mt-12" data-content>
                                <Button href={button.href} className="-md -solid -button-type-1">
                                    {button.label}
                                </Button>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
