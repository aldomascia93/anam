'use client';

import { useGSAP } from '@gsap/react';
import { usePathname } from 'next/navigation';

import { gsap, ScrollTrigger, SplitText, registerGsap } from '@/lib/gsap';

/**
 * Port of `modules/footerTitleReveal.js`.
 *
 * The footer itself stays a server component; only this behaviour is client.
 * The component renders nothing, so the effect runs against the document.
 */
export function FooterTitleReveal() {
    const pathname = usePathname();

    useGSAP(
        () => {
            registerGsap();

            const footer = document.querySelector('[data-footer]');
            const title = footer?.querySelector('[data-title]');

            if (!footer || !title) {
                return;
            }

            const wrappers = new SplitText(title, {
                type: 'chars',
                aria: 'none',
                charsClass: 'char-wrapper',
            });

            const inner = new SplitText(wrappers.chars, {
                type: 'chars',
                aria: 'none',
                charsClass: 'char-inner',
            });

            const timeline = gsap.timeline({ paused: true });

            timeline.fromTo(
                inner.chars,
                { y: '100%' },
                {
                    y: '0%',
                    duration: 1.4,
                    stagger: 0.06,
                    ease: 'power4.out',
                },
            );

            const trigger = ScrollTrigger.create({
                trigger: title,
                start: 'top bottom',
                onEnter: () => timeline.play(),
                onLeave: () => timeline.reverse(),
                onLeaveBack: () => timeline.reverse(),
            });

            return () => {
                trigger.kill();
                timeline.kill();

                if (inner.elements[0]?.isConnected) {
                    inner.revert();
                    wrappers.revert();
                }
            };
        },
        { dependencies: [pathname], revertOnUpdate: true },
    );

    return null;
}
