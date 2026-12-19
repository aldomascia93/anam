'use client';

import { useGSAP } from '@gsap/react';
import { useRef } from 'react';

import { Marquee } from '@/components/blocks/Marquee';
import { PortfolioScreen1 } from '@/components/blocks/PortfolioScreen1';
import { Image } from '@/components/ui/Image';
import { projectsFullScreen, projectsScroll1 } from '@/data/projects';
import { initParallax, initSectionScrollShift } from '@/lib/animations';
import { gsap, ScrollTrigger, registerGsap } from '@/lib/gsap';
import type { DataAttributes } from '@/lib/types';

const portfolioAnim = [
    { direction: 'right', speed: '40', index: 0 },
    { direction: 'left', speed: '80', index: 1 },
    { direction: 'right', speed: '40', index: 2 },
    { direction: 'left', speed: '80', index: 3 },
    { direction: 'right', speed: '40', index: 0 },
];

const imgs = [
    {
        img: projectsFullScreen[2].img,
        alt: projectsFullScreen[2].alt,
        className: '-rotate-14',
    },
    {
        img: projectsFullScreen[1].img,
        alt: projectsFullScreen[1].alt,
        className: 'rotate-12 translate-y-[20px]',
    },
];

/** Blocco della home con immagini impilate e marquee che si rivela allo scroll. */
export function ImageStackSection(props: DataAttributes) {
    const rootRef = useRef<HTMLDivElement>(null);

    useGSAP(() => {
        registerGsap();

        const root = rootRef.current;

        if (!root) return;

        const imagesContainer = root.querySelector<HTMLElement>(
            '[data-image-stack-images-container]',
        );
        const contentContainer = root.querySelector<HTMLElement>(
            '[data-image-stack-content-container]',
        );

        if (!imagesContainer || !contentContainer) return;

        const marquees = Array.from(
            imagesContainer.querySelectorAll<HTMLElement>('[data-image-stack-marquee]'),
        );
        const images = Array.from(
            imagesContainer.querySelectorAll<HTMLElement>('[data-image-stack-image]'),
        );

        const disposers: Array<() => void> = [];

        // The two static project cards live outside the animated wrapper but in
        // the same section, so generic module hooks are resolved from the section.
        const scope = root.closest('section') ?? root;

        marquees.forEach((element) => {
            const timeline = gsap.timeline({ defaults: { ease: 'none' } });

            gsap.set(element, { opacity: 0 });

            timeline.to(element, {
                opacity: 1,
                ease: 'sine.out',
            });

            ScrollTrigger.create({
                animation: timeline,
                trigger: element,
                start: 'top top+=90%',
                end: '+=120%',
                scrub: true,
            });
        });

        const timeline = gsap.timeline({ defaults: { ease: 'none' } });

        const reveal = {
            bg: root.querySelector<HTMLElement>('[data-image-stack-content-bg]'),
            marquee: root.querySelector<HTMLElement>('[data-image-stack-content-marquee]'),
            info: root.querySelector<HTMLElement>('[data-image-stack-content-info]'),
            image: root.querySelector<HTMLElement>('[data-image-stack-content-image]'),
            title: root.querySelector<HTMLElement>('[data-image-stack-content-title]'),
        };

        if (!reveal.image || !reveal.bg) return;

        const stackImage = getComputedStyle(images[0]);
        const stackImageInitial = {
            width: stackImage.width,
            height: stackImage.height,
        };

        const mainImage = getComputedStyle(reveal.image);
        const mainImageInitial = {
            width: mainImage.width,
            height: mainImage.height,
        };

        gsap.set([...images, reveal.image], {
            y: '400px',
            clipPath: 'inset(50% round 24px)',
        });

        gsap.set([reveal.image], {
            ...stackImageInitial,
        });

        timeline
            .to([...images, reveal.image], {
                clipPath: 'inset(0% round 24px)',
                y: '0px',
                stagger: 0.6,
                duration: 1.2,
                ease: 'power3.inOut',
            })
            .fromTo(
                reveal.bg,
                { clipPath: 'inset(100% 0% 0% 0%)' },
                {
                    clipPath: 'inset(0% 0% 0% 0%)',
                    duration: 1.3,
                    ease: 'power3.inOut',
                },
                '>-=0.2',
            )
            .to(
                reveal.image,
                {
                    ...mainImageInitial,
                    rotate: 0,
                    duration: 1.3,
                    ease: 'power3.inOut',
                },
                '<',
            )
            .call(() => {
                contentContainer.classList.toggle('bg-dark-2');
                contentContainer.classList.toggle('pointer-events-none');
            });

        if (reveal.info && reveal.marquee && reveal.title) {
            timeline
                .fromTo(
                    reveal.info,
                    { y: '32px', opacity: 0 },
                    {
                        y: '0px',
                        opacity: 1,
                        duration: 0.8,
                        ease: 'power3.out',
                    },
                    '>-=0.3',
                )
                .fromTo(
                    reveal.marquee,
                    { y: '32px', opacity: 0 },
                    {
                        y: '0px',
                        opacity: 0.2,
                        duration: 0.8,
                        ease: 'power3.out',
                    },
                    '<+=0.1',
                )
                .fromTo(
                    reveal.title,
                    { y: '20px', opacity: 0 },
                    {
                        y: '0px',
                        opacity: 1,
                        duration: 0.8,
                        ease: 'power3.out',
                    },
                    '<',
                );
        }

        gsap.set(root, {
            height: `${timeline.duration() * 100}vh`,
        });

        const triggerEnd = ScrollTrigger.create({
            animation: timeline,
            trigger: root,
            start: 'top top+=80%',
            end: 'bottom bottom',
            scrub: 0.4,
        });

        ScrollTrigger.refresh();

        const shiftElement = root.querySelector<HTMLElement>(
            '[data-image-stack-section-shift]',
        );
        const parallaxElement = root.querySelector<HTMLElement>('[data-image-stack-parallax]');

        if (shiftElement) {
            disposers.push(
                initSectionScrollShift(shiftElement, {
                    start: triggerEnd.end,
                    end: '+=100%',
                }),
            );
        }

        if (parallaxElement) {
            disposers.push(
                initParallax(parallaxElement, {
                    parallax: 0.5,
                    start: triggerEnd.end,
                    end: '+=100%',
                    fromProgress: 0.5,
                }),
            );
        }

        // The remaining cards use the generic hooks from the reference.
        scope.querySelectorAll<HTMLElement>('[data-module~="section-shift"]').forEach(
            (element) => {
                disposers.push(initSectionScrollShift(element));
            },
        );

        scope.querySelectorAll<HTMLElement>('[data-module~="parallax"]').forEach((element) => {
            disposers.push(initParallax(element));
        });
        return () => {
            disposers.forEach((dispose) => dispose());

            contentContainer.classList.remove('bg-dark-2');
            contentContainer.classList.remove('pointer-events-none');
        };
    }, { scope: rootRef });

    return (
        <section className="" {...props}>
            <div className="overflow-clip relative" data-module="image-stack-reveal" data-image-stack-reveal ref={rootRef}>
                <div className="sticky top-0 h-screen">
                    <div
                        className="absolute inset-0 flex items-center size-full"
                        data-image-stack-images-container
                    >
                        <div className="absolute-center flex justify-center items-center z-1">
                            {imgs.map((item) => (
                                <div className="absolute" key={item.alt}>
                                    <div
                                        className={`overflow-clip relative w-[180px] md:w-[220px] lg:w-[280px] aspect-2/3 rounded-16 lg:rounded-24 ${item.className}`}
                                        data-image-stack-image
                                    >
                                        <Image
                                            src={item.img.portrait}
                                            alt={item.alt}
                                            sizes="(min-width: 1024px) 280px, (min-width: 768px) 220px, 180px"
                                            className="size-full object-cover"
                                        />
                                    </div>
                                </div>
                            ))}
                        </div>

                        <div className="w-full space-y-[-2vh]">
                            {portfolioAnim.map((item, index) => (
                                <div className="overflow-clip opacity-6" key={index}>
                                    <Marquee
                                        delimeter="dot"
                                        variant="fullScreenStack"
                                        data-direction={item.direction}
                                        data-speed={item.speed}
                                        text={projectsScroll1[item.index].title}
                                        data-image-stack-marquee
                                    />
                                </div>
                            ))}
                        </div>
                    </div>

                    <div
                        className="dark overflow-clip absolute top-0 z-1 w-full pointer-events-none"
                        data-image-stack-content-container
                    >
                        <PortfolioScreen1
                            data={projectsFullScreen[0]}
                            imageWrapClass="rotate-4"
                            attrs={{
                                wrapper: { 'data-image-stack-section-shift': '' },
                                bg: { 'data-image-stack-content-bg': '' },
                                bgImage: { 'data-image-stack-parallax': '0.5' },
                                info: { 'data-image-stack-content-info': '' },
                                marquee: { 'data-image-stack-content-marquee': '' },
                                image: { 'data-image-stack-content-image': '' },
                                title: { 'data-image-stack-content-title': '' },
                            }}
                        />
                    </div>
                </div>
            </div>

            <div className="dark bg-dark-2">
                {projectsFullScreen.slice(1, 3).map((item) => (
                    <PortfolioScreen1
                        key={item.title}
                        data={item}
                        attrs={{
                            wrapper: {
                                'data-module': 'section-shift',
                                'data-section-shift': '',
                            },
                            bgImage: { 'data-module': 'parallax', 'data-parallax': '0.5' },
                        }}
                    />
                ))}
            </div>
        </section>
    );
}
