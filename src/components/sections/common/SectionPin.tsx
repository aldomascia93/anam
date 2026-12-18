'use client';

import { useGSAP } from '@gsap/react';
import { useRef, type HTMLAttributes, type ReactNode } from 'react';

import { ScrollTrigger, registerGsap } from '@/lib/gsap';
import type { DataAttributes } from '@/lib/types';

export type SectionPinProps = DataAttributes &
    Omit<HTMLAttributes<HTMLElement>, 'children'> & {
        children?: ReactNode;
    };

/**
 * Port of `modules/sectionPinElement.js`.
 *
 * Pins the `[data-section-pin-item]` element at the centre of the viewport until
 * the section bottom reaches the viewport bottom, then fades it after 10%.
 */
export function SectionPin({ children, ...props }: SectionPinProps) {
    const ref = useRef<HTMLElement>(null);

    useGSAP(
        () => {
            registerGsap();

            const target = ref.current;

            if (!target) return;

            const item = target.querySelector<HTMLElement>('[data-section-pin-item]');

            if (!item) return;

            ScrollTrigger.create({
                trigger: item,
                start: 'center center',
                endTrigger: target,
                end: 'bottom bottom',
                pin: true,
                pinSpacing: false,
                onUpdate: (self) => {
                    if (self.progress > 0.1 && !item.classList.contains('opacity-10')) {
                        item.classList.add('opacity-10');
                    }

                    if (self.progress < 0.1 && item.classList.contains('opacity-10')) {
                        item.classList.remove('opacity-10');
                    }
                },
            });
        },
        { scope: ref },
    );

    return (
        <section ref={ref} data-module="section-pin" data-section-pin {...props}>
            {children}
        </section>
    );
}
