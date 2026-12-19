'use client';

import { useGSAP } from '@gsap/react';
import { Fragment, useRef } from 'react';

import { Button } from '@/components/ui/Button';
import { Image } from '@/components/ui/Image';
import { Subtitle } from '@/components/ui/Subtitle';
import { servicesBig } from '@/data/services';
import { siteCopy } from '@/data/site';
import { gsap, registerGsap } from '@/lib/gsap';
import { routes } from '@/lib/routes';
import { splitTextIntoLines } from '@/lib/splitText';
import { cn } from '@/lib/cn';
import type { DataAttributes } from '@/lib/types';

export type ServicesLinksProps = DataAttributes & {
    className?: string;
};

type ContentItem = {
    content: HTMLElement;
    image: HTMLElement;
    titleLines: Element[];
    textLines: Element[];
    tagLines: Element[];
    tween: gsap.core.Timeline | null;
};

/** Elenco dei percorsi di formazione in home, con anteprima al passaggio del mouse. */
export function ServicesLinks({ className, ...props }: ServicesLinksProps) {
    const rootRef = useRef<HTMLElement>(null);
    const { contextSafe } = useGSAP({ scope: rootRef });

    useGSAP(
        () => {
            registerGsap();

            const root = rootRef.current;

            if (!root) return;

            const wrapper = root.querySelector<HTMLElement>('[data-wrap]');
            const titles = Array.from(root.querySelectorAll<HTMLElement>('[data-title]'));
            const splits: ReturnType<typeof splitTextIntoLines>[] = [];

            const contents: ContentItem[] = Array.from(
                root.querySelectorAll<HTMLElement>('[data-content]'),
            ).map((content) => {
                const title = content.querySelector('[data-content-title]');
                const text = content.querySelector('[data-content-text]');

                if (title) splits.push(splitTextIntoLines(title));
                if (text) splits.push(splitTextIntoLines(text));

                content.querySelectorAll('[data-content-tag]').forEach((tag) => {
                    splits.push(splitTextIntoLines(tag));
                });

                return {
                    content,
                    image: content.querySelector<HTMLElement>('[data-content-image]') as HTMLElement,
                    titleLines: Array.from(content.querySelectorAll('[data-content-title] .line-inner')),
                    textLines: Array.from(content.querySelectorAll('[data-content-text] .line-inner')),
                    tagLines: Array.from(content.querySelectorAll('[data-content-tag] .line-inner')),
                    tween: null,
                };
            });

            if (!wrapper || !contents.length) {
                splits.forEach((split) => split.revert());
                return;
            }

            let activeIndex = 0;

            const setElements = () => {
                gsap.set(titles, { opacity: 0.5 });
                gsap.set(titles[0], { opacity: 1 });

                contents.forEach((item, index) => {
                    if (index === 0) return;

                    gsap.set(item.image, { clipPath: 'inset(50% round 16px)' });
                    gsap.set([...item.titleLines, ...item.textLines, ...item.tagLines], {
                        yPercent: 100,
                    });
                });

                gsap.set(wrapper, { height: contents[0].content.scrollHeight });
            };

            const animateOut = (item: ContentItem) => {
                item.tween?.kill();

                item.tween = gsap.timeline({
                    onComplete: () => {
                        item.tween = null;
                    },
                });

                item.tween
                    .to(
                        item.image,
                        {
                            clipPath: 'inset(50% round 16px)',
                            duration: 0.3,
                            ease: 'power2.in',
                        },
                        '<',
                    )
                    .to(
                        [...item.titleLines, ...item.textLines, ...item.tagLines],
                        {
                            yPercent: 100,
                            opacity: 0,
                            duration: 0.3,
                            ease: 'power2.in',
                        },
                        '<',
                    );
            };

            const animateIn = (item: ContentItem) => {
                item.tween?.kill();

                item.tween = gsap.timeline({
                    onComplete: () => {
                        item.tween = null;
                    },
                });

                item.tween
                    .to(
                        item.image,
                        {
                            clipPath: 'inset(0% round 16px)',
                            duration: 0.4,
                            ease: 'power3.out',
                        },
                        '<+0.1',
                    )
                    .to(
                        item.titleLines,
                        {
                            yPercent: 0,
                            opacity: 1,
                            duration: 0.4,
                            stagger: 0.025,
                            ease: 'power3.out',
                        },
                        '<+0.05',
                    )
                    .to(
                        item.textLines,
                        {
                            yPercent: 0,
                            opacity: 1,
                            duration: 0.4,
                            stagger: 0.025,
                            ease: 'power3.out',
                        },
                        '<+0.05',
                    )
                    .to(
                        item.tagLines,
                        {
                            yPercent: 0,
                            opacity: 1,
                            duration: 0.4,
                            stagger: 0.025,
                            ease: 'power3.out',
                        },
                        '<+0.1',
                    );
            };

            const animateWrapper = (item: ContentItem) => {
                gsap.to(wrapper, {
                    height: item.content.scrollHeight,
                    duration: 0.4,
                    ease: 'power2.inOut',
                    overwrite: true,
                });
            };

            const handlers = titles.map((title, index) => {
                const handler = contextSafe(() => {
                    if (index === activeIndex) return;

                    const currentItem = contents[activeIndex];
                    const nextItem = contents[index];

                    animateOut(currentItem);
                    animateIn(nextItem);
                    animateWrapper(nextItem);

                    gsap.to(titles[activeIndex], {
                        opacity: 0.5,
                        duration: 0.2,
                        overwrite: true,
                    });

                    gsap.to(titles[index], {
                        opacity: 1,
                        duration: 0.2,
                        overwrite: true,
                    });

                    activeIndex = index;
                });

                title.addEventListener('mouseenter', handler);
                title.addEventListener('focus', handler);

                return () => {
                    title.removeEventListener('mouseenter', handler);
                    title.removeEventListener('focus', handler);
                };
            });

            setElements();

            return () => {
                handlers.forEach((dispose) => dispose());
                contents.forEach((item) => item.tween?.kill());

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
            className={cn('servicesLinks', className)}
            data-module="services-links"
            data-services-links
            {...props}
        >
            <div data-anim-container className="container">
                <div className="grid-main">
                    <div className="col-span-full md:col-span-3 lg:col-span-3 max-md:order-2">
                        <div className="relative mt-8 md:mt-0 h-full">
                            <div className="absolute md:relative top-0.5 right-0 rounded-full size-1.5 bg-surface-1" />

                            <div
                                className="servicesLinks__wrap relative lg:sticky lg:top-[25vh] max-w-[260px] mt-6 md:mt-8 lg:mt-12"
                                data-wrap
                            >
                                {servicesBig.map((item) => (
                                    <div
                                        key={item.title}
                                        className="servicesLinks__content absolute top-0 left-0"
                                        data-content
                                    >
                                        <Image
                                            src={item.img}
                                            alt={item.alt}
                                            width={1600}
                                            height={1200}
                                            sizes="(min-width: 1024px) 140px, (min-width: 768px) 100px, 120px"
                                            className="size-30 md:size-25 lg:size-35 rounded-16 object-cover"
                                            data-content-image
                                        />

                                        <div
                                            className="text-24 md:text-20 leading-100 -tracking-2 font-medium mt-6"
                                            data-content-title
                                        >
                                            {item.title}
                                        </div>

                                        <p className="mt-4" data-content-text>
                                            {item.text}
                                        </p>

                                        <div className="flex flex-col gap-2 mt-6">
                                            {item.tags?.slice(0, 3).map((tag) => (
                                                <div
                                                    key={tag}
                                                    className="text-10 md:text-12 leading-100 tracking-2 uppercase font-medium"
                                                    data-content-tag
                                                >
                                                    {tag}
                                                </div>
                                            ))}
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>

                    <div className="col-span-full md:col-[5/-1] lg:col-[5/-1] xl:col-[4/-1] max-md:order-1">
                        <Subtitle className="mb-2">{siteCopy.services.subtitle}</Subtitle>

                        <div className="flex flex-col">
                            {servicesBig.map((item) => (
                                <Fragment key={item.title}>
                                    <div
                                        className="servicesLinks__title relative flex justify-between items-center py-4 md:py-7"
                                        data-title
                                        tabIndex={0}
                                    >
                                        <h3 className="text-40 md:text-52 lg:text-80 xl:text-100 leading-100 -tracking-3 font-medium">
                                            {item.title}
                                        </h3>

                                        <div className="rounded-full size-1.5 bg-surface-1" />
                                    </div>

                                    <div className="h-px w-full bg-line-1" />
                                </Fragment>
                            ))}
                        </div>

                        <div className="mt-8 md:mt-10 lg:mt-15">
                            <Button
                                href={routes.services}
                                className="-md -solid -button-type-1"
                            >
                                {siteCopy.services.cta}
                            </Button>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
