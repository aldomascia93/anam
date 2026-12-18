'use client';

import { gsap, ScrollTrigger } from './gsap';
import { gsapMedia } from './media';

export type SectionShiftConfig = {
    yPercent?: number;
    scale?: number;
    start?: string | number;
    end?: string | number;
};

/**
 * Port of `modules/SectionScrollShift.js`.
 *
 * Moves and fades a section as it leaves the viewport. The reference reads the
 * `data-y-percent`, `data-start` and `data-end` hooks from the element.
 */
export function initSectionScrollShift(
    root: HTMLElement,
    options: SectionShiftConfig = {},
): () => void {
    const yPercent = options.yPercent ?? Number(root.dataset.yPercent ?? 40);
    const scale = options.scale ?? 0.94;
    const start = options.start ?? root.dataset.start ?? 'bottom bottom+=20%';
    const end = options.end ?? root.dataset.end ?? 'bottom top';

    const matchMedia = gsap.matchMedia();

    matchMedia.add(gsapMedia(), (context) => {
        const { lg } = context.conditions as Record<string, boolean>;

        const tween = gsap.to(root, {
            yPercent,
            scale: lg ? scale : 1,
            opacity: 0,
            ease: 'sine.in',
        });

        ScrollTrigger.create({
            animation: tween,
            trigger: root,
            start,
            end,
            scrub: true,
        });
    });

    return () => matchMedia.revert();
}

export type ParallaxConfig = {
    parallax?: number;
    start?: string | number;
    end?: string | number;
    /** `Parallax` starts at 0, `Parallax2` starts at 0.5. */
    fromProgress?: number;
};

/**
 * Port of `modules/Parallax.js` (`Parallax` and `Parallax2`).
 *
 * The image is scaled just enough to cover the root at every scroll position,
 * then translated. The scale is computed once from four critical points.
 */
export function initParallax(root: HTMLElement, options: ParallaxConfig = {}): () => void {
    const target = root.querySelector(':scope > *') as HTMLElement | null;

    if (!target) {
        return () => {};
    }

    const speed = options.parallax ?? Number(root.dataset.parallax ?? 0.2);
    const start = options.start ?? 'top bottom';
    const end = options.end ?? 'bottom top';
    const fromProgress = options.fromProgress ?? 0;

    const rootHeight = root.offsetHeight;
    const targetHeight = target.offsetHeight;
    const viewportHeight = window.innerHeight;

    const shift = targetHeight * speed;

    const getRequiredScale = (progress: number) => {
        const travel = viewportHeight + rootHeight;
        const rootTop = viewportHeight - travel * progress;
        const visibleTop = Math.max(0, -rootTop);
        const visibleBottom = Math.min(rootHeight, viewportHeight - rootTop);

        if (visibleBottom <= visibleTop) {
            return 1;
        }

        const y = gsap.utils.interpolate(-shift, shift, progress);

        const scaleFromTop = (rootHeight + 2 * y - 2 * visibleTop) / targetHeight;
        const scaleFromBottom = (2 * visibleBottom - rootHeight - 2 * y) / targetHeight;

        return Math.max(1, scaleFromTop, scaleFromBottom);
    };

    const criticalPoints = [
        fromProgress,
        1,
        viewportHeight / (viewportHeight + rootHeight),
        rootHeight / (viewportHeight + rootHeight),
    ];

    const scale = Math.max(...criticalPoints.map(getRequiredScale));

    const tween = gsap.fromTo(
        target,
        {
            yPercent: fromProgress === 0 ? -speed * 100 : 0,
            scale,
        },
        {
            yPercent: speed * 100,
            scale,
            ease: 'none',
        },
    );

    const trigger = ScrollTrigger.create({
        animation: tween,
        trigger: root,
        start,
        end,
        scrub: true,
        invalidateOnRefresh: true,
    });

    return () => {
        trigger.kill();
        tween.kill();
    };
}
