'use client';

import { gsap, registerGsap } from './gsap';
import { splitTextIntoChars } from './splitText';

/**
 * Port of `modules/priceChange.js`, `modules/ToggleContent.js` and the
 * `priceSwitch` part of `Forms.js`.
 *
 * The reference bound these behaviours to `data-module` hooks; in Next the
 * owning component calls `initPriceToggle()` once and receives a cleanup.
 */
export function initPriceToggle(root: HTMLElement): () => void {
    registerGsap();

    const cleanups: Array<() => void> = [];
    const timelines = new Set<gsap.core.Timeline>();

    // priceSwitch: sliding thumb.
    root.querySelectorAll<HTMLElement>('[data-price-switch]').forEach((element) => {
        const thumb = element.querySelector<HTMLElement>('[data-price-switch-thumb]');
        const radios = Array.from(element.querySelectorAll<HTMLInputElement>('input[type="radio"]'));
        const labels = Array.from(element.querySelectorAll<HTMLElement>('[data-price-switch-item]'));

        if (!thumb || radios.length === 0) return;

        const update = (active: HTMLInputElement | undefined) => {
            if (!active) return;

            const label = active.closest<HTMLElement>('[data-price-switch-item]');

            if (!label) return;

            thumb.style.width = `${label.offsetWidth}px`;
            thumb.style.transform = `translateX(${label.offsetLeft}px)`;

            labels.forEach((item) => {
                item.classList.toggle('is-active', item === label);
            });
        };

        const handlers = radios.map((radio) => {
            const handler = () => update(radio);
            radio.addEventListener('change', handler);
            return () => radio.removeEventListener('change', handler);
        });

        update(radios.find((radio) => radio.checked));
        cleanups.push(...handlers);
    });

    // ToggleGroup: switches between pricing cards.
    root.querySelectorAll<HTMLElement>('[data-toggle-group]').forEach((element) => {
        const name = element.getAttribute('data-toggle-group');

        if (!name) return;

        const targets = Array.from(
            root.querySelectorAll<HTMLElement>(`[data-toggle-group-target="${name}"]`),
        );

        const handler = (event: Event) => {
            const input = event.target as HTMLInputElement;

            targets.forEach((target) => {
                const classes = target.getAttribute('data-toggle-group-class');
                if (classes) target.classList.add(...classes.split(' '));
            });

            const activeTarget = root.querySelector<HTMLElement>(
                `[data-toggle-group-option="${input.value}"]`,
            );

            if (activeTarget?.hasAttribute('data-toggle-group-class')) {
                activeTarget.classList.remove(
                    ...(activeTarget.getAttribute('data-toggle-group-class') ?? '').split(' '),
                );
            }
        };

        element.addEventListener('change', handler);
        cleanups.push(() => element.removeEventListener('change', handler));
    });

    // ToggleContent: swaps prices/durations and animates the characters.
    root.querySelectorAll<HTMLElement>('[data-module~="toggle-content"]').forEach((element) => {
        const name = element.dataset.toggleName;

        if (!name) return;

        const inputs = Array.from(element.querySelectorAll<HTMLInputElement>('input'));
        const targets = Array.from(
            root.querySelectorAll<HTMLElement>(`[data-toggle-target="${name}"]`),
        );

        let isAnimating = false;

        const normalize = (value: string | undefined) => value?.toLowerCase().replace(/\s+/g, '-');

        const getContent = (target: HTMLElement, value: string) => {
            const key = value === 'unchecked' ? 'default' : value;
            return target.getAttribute(`data-toggle-${key}`);
        };

        const animateText = (target: HTMLElement, newText: string) => {
            let current = target.querySelector<HTMLElement>('[data-toggle-item]');

            if (!current) {
                // The initial `update()` passes the text that is already there;
                // animating it would only add a wrapper and a pointless swap.
                if (target.textContent === newText) return null;

                current = document.createElement('span');
                current.dataset.toggleItem = '';
                current.textContent = target.textContent;

                target.innerHTML = '';
                target.append(current);
                splitTextIntoChars(current);
            } else {
                // A swap interrupted by a remount (the effect runs twice in
                // development) leaves extra items behind: keep the visible one.
                target.querySelectorAll<HTMLElement>('[data-toggle-item]').forEach((item) => {
                    if (item !== current) item.remove();
                });

                if (current.textContent === newText) {
                    current.style.position = '';
                    current.style.inset = '';
                    target.style.width = '';

                    return null;
                }
            }

            const oldWidth = current.offsetWidth;

            const newElement = document.createElement('span');
            newElement.dataset.toggleItem = '';
            newElement.textContent = newText;

            target.append(newElement);
            splitTextIntoChars(newElement);

            const newWidth = newElement.offsetWidth;

            const oldChars = current.querySelectorAll('.char-inner');
            const newChars = newElement.querySelectorAll('.char-inner');

            gsap.set(newElement, { position: 'absolute', inset: 0 });
            gsap.set(newChars, { y: '100%' });
            gsap.set(target, { width: oldWidth });

            const tl = gsap.timeline({
                onComplete: () => {
                    current?.remove();
                    newElement.style.position = '';
                    newElement.style.inset = '';
                    gsap.set(target, { width: '' });
                    timelines.delete(tl);
                },
            });

            timelines.add(tl);

            tl.to(target, { width: newWidth, duration: 0.6, ease: 'power4.out' }, 0);
            tl.to(
                oldChars,
                {
                    y: '-100%',
                    duration: 0.6,
                    delay: -0.25,
                    ease: 'power4.in',
                    stagger: 0.015,
                },
                0,
            );
            tl.to(
                newChars,
                {
                    y: '0%',
                    duration: 0.6,
                    ease: 'power4.out',
                    stagger: 0.015,
                },
                0.15,
            );

            return tl;
        };

        const update = (rawValue: string | undefined) => {
            const value = normalize(rawValue);

            if (isAnimating || value === undefined) return;

            const animations: gsap.core.Timeline[] = [];

            targets.forEach((target) => {
                const content = getContent(target, value);

                if (content === null) return;

                if (target.hasAttribute('data-toggle-animate')) {
                    const animation = animateText(target, content);

                    if (animation) animations.push(animation);
                } else {
                    target.textContent = content;
                }
            });

            if (animations.length === 0) return;

            isAnimating = true;
            element.classList.add('pointer-events-none');

            const duration = Math.max(...animations.map((animation) => animation.duration()));

            gsap.delayedCall(duration, () => {
                isAnimating = false;
                element.classList.remove('pointer-events-none');
            });
        };

        const getValue = () => {
            const checkbox = element.querySelector<HTMLInputElement>('input[type="checkbox"]');

            if (checkbox) {
                return checkbox.checked ? 'checked' : 'unchecked';
            }

            return element.querySelector<HTMLInputElement>('input:checked')?.value;
        };

        const handlers = inputs.map((input) => {
            const handler = () => update(getValue());
            input.addEventListener('change', handler);
            return () => input.removeEventListener('change', handler);
        });

        update(getValue());
        cleanups.push(...handlers);
    });

    return () => {
        cleanups.forEach((cleanup) => cleanup());
        timelines.forEach((timeline) => timeline.kill());
        timelines.clear();
    };
}
