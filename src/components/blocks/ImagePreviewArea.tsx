'use client';

import { useEffect, useRef, type ReactNode } from 'react';

import { imageSrc } from '@/components/ui/Image';
import { cn } from '@/lib/cn';
import { gsap, registerGsap } from '@/lib/gsap';
import type { DataAttributes } from '@/lib/types';

export type ImagePreviewAreaProps = DataAttributes & {
    className?: string;
    children?: ReactNode;
};

const CONFIG = {
    maxLayers: 3,

    // Physics
    follow: 0.2,
    damping: 0.4,

    rotation: 0.14,
    skew: 0.04,

    scaleX: 0.002,
    scaleY: 0.001,

    imageFollowX: -0.25,
    imageFollowY: -0.5,
    imageDamping: 0.85,
};

/**
 * Port of `modules/HoverImagePreview.js`.
 *
 * Items inside the area opt in with `data-image="path/to/image.webp"`; a fixed
 * preview stack is appended to `<body>`, exactly like the reference manager.
 */
export function ImagePreviewArea({ className, children, ...props }: ImagePreviewAreaProps) {
    const rootRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        registerGsap();

        const root = rootRef.current;

        if (!root) return;

        const items = Array.from(root.querySelectorAll<HTMLElement>('[data-image]'));
        const hoverClass = root.dataset.hoverClass ?? null;
        const dimClass = root.dataset.dimClass ?? null;

        const setActiveItem = (item: HTMLElement | null) => {
            if (hoverClass) {
                items.forEach((element) => element.classList.toggle(hoverClass, element === item));
            }

            if (dimClass) {
                items.forEach((element) => element.classList.toggle(dimClass, element !== item));
            }
        };

        const wrapper = document.createElement('div');
        wrapper.className = 'image-preview';
        wrapper.setAttribute('aria-hidden', 'true');

        const stack = document.createElement('div');
        stack.className = 'image-preview__stack size-full';

        wrapper.append(stack);
        document.body.append(wrapper);

        const layers: HTMLImageElement[] = [];

        const state = {
            x: 0,
            y: 0,
            vx: 0,
            vy: 0,
            imageX: 0,
            imageY: 0,
        };

        const mouse = {
            x: 0,
            y: 0,
        };

        let isInsideArea = false;
        let isVisible = false;
        let isInViewport = false;
        let isDestroyed = false;

        const setWrapperX = gsap.quickSetter(wrapper, 'x', 'px');
        const setWrapperY = gsap.quickSetter(wrapper, 'y', 'px');
        const setWrapperRotation = gsap.quickSetter(wrapper, 'rotation', 'deg');
        const setWrapperSkewX = gsap.quickSetter(wrapper, 'skewX', 'deg');
        const setWrapperScaleX = gsap.quickSetter(wrapper, 'scaleX');
        const setWrapperScaleY = gsap.quickSetter(wrapper, 'scaleY');
        const setStackX = gsap.quickSetter(stack, 'x', 'px');
        const setStackY = gsap.quickSetter(stack, 'y', 'px');

        gsap.set(wrapper, { clipPath: 'inset(50% round 24px)' });

        const clearLayers = () => {
            layers.forEach((layer) => {
                gsap.killTweensOf(layer);
                layer.remove();
            });

            layers.length = 0;
        };

        const hide = () => {            isVisible = false;

            gsap.killTweensOf(wrapper);
            gsap.to(wrapper, {
                clipPath: 'inset(50% round 24px)',
                duration: 0.8,
                ease: 'power3.out',
                onComplete: () => {
                    if (isDestroyed) return;

                    clearLayers();
                },
            });
        };

        const show = () => {
            gsap.killTweensOf(wrapper);
            gsap.to(wrapper, {
                clipPath: 'inset(0% round 24px)',
                duration: 1,
                ease: 'power3.out',
            });
        };

        const changeImage = (src: string) => {
            const layer = document.createElement('img');

            layer.src = imageSrc(src);
            layer.alt = '';
            layer.className = 'absolute inset-0 size-full object-cover';

            stack.append(layer);
            layers.push(layer);

            gsap.fromTo(
                layer,
                { clipPath: 'inset(50% round 24px)' },
                { clipPath: 'inset(0% round 24px)', duration: 1, ease: 'power3.out' },
            );

            if (layers.length > CONFIG.maxLayers) {
                const oldLayer = layers.shift();

                if (oldLayer) {
                    gsap.to(oldLayer, {
                        opacity: 0,
                        duration: 0.4,
                        onComplete: () => oldLayer.remove(),
                    });
                }
            }
        };

        const onItemEnter = (event: Event) => {
            if (isDestroyed || !isInsideArea) return;

            const item = event.currentTarget as HTMLElement;
            const src = item.dataset.image;

            setActiveItem(item);

            if (!isVisible) {
                isVisible = true;
                show();
            }

            if (src) changeImage(src);
        };

        const onMouseEnter = () => {
            if (isDestroyed) return;

            isInsideArea = true;
        };

        const onMouseLeave = () => {
            if (isDestroyed) return;

            isInsideArea = false;
            isVisible = false;

            setActiveItem(null);
            hide();
        };

        const onMouseMove = (event: MouseEvent) => {
            mouse.x = event.clientX;
            mouse.y = event.clientY;
        };

        const onTick = () => {
            if (isDestroyed || !isInViewport) return;

            const dx = mouse.x - state.x;
            const dy = mouse.y - state.y;

            state.vx += dx * CONFIG.follow;
            state.vy += dy * CONFIG.follow;

            state.vx *= CONFIG.damping;
            state.vy *= CONFIG.damping;

            state.x += state.vx;
            state.y += state.vy;

            const speed = Math.sqrt(state.vx * state.vx + state.vy * state.vy);

            state.imageX += state.vx * CONFIG.imageFollowX;
            state.imageY += state.vy * CONFIG.imageFollowY;

            state.imageX *= CONFIG.imageDamping;
            state.imageY *= CONFIG.imageDamping;

            setWrapperX(state.x);
            setWrapperY(state.y);
            setWrapperRotation(state.vx * CONFIG.rotation);
            setWrapperSkewX(state.vx * CONFIG.skew);
            setWrapperScaleX(1 + speed * CONFIG.scaleX);
            setWrapperScaleY(1 - speed * CONFIG.scaleY);
            setStackX(state.imageX);
            setStackY(state.imageY);
        };

        // The manager keeps a continuous velocity, so the preview trails the
        // pointer instead of jumping to it.
        state.x = window.innerWidth / 2;
        state.y = window.innerHeight / 2;
        mouse.x = state.x;
        mouse.y = state.y;

        window.addEventListener('mousemove', onMouseMove);
        root.addEventListener('mouseenter', onMouseEnter);
        root.addEventListener('mouseleave', onMouseLeave);
        items.forEach((item) => item.addEventListener('mouseenter', onItemEnter));
        gsap.ticker.add(onTick);

        const observer = new IntersectionObserver(([entry]) => {
            isInViewport = entry.isIntersecting;
        });

        observer.observe(root);

        return () => {
            isDestroyed = true;

            observer.disconnect();

            window.removeEventListener('mousemove', onMouseMove);
            root.removeEventListener('mouseenter', onMouseEnter);
            root.removeEventListener('mouseleave', onMouseLeave);
            items.forEach((item) => item.removeEventListener('mouseenter', onItemEnter));

            gsap.ticker.remove(onTick);
            gsap.killTweensOf(wrapper);
            gsap.killTweensOf(stack);

            items.forEach((item) => {
                if (hoverClass) item.classList.remove(hoverClass);
                if (dimClass) item.classList.remove(dimClass);
            });

            clearLayers();
            wrapper.remove();
        };
    }, []);

    return (
        <div ref={rootRef} data-module="image-preview" className={cn(className)} {...props}>
            {children}
        </div>
    );
}
