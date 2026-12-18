'use client';

import { useEffect, useRef } from 'react';

import { siteCopy } from '@/data/site';
import type { DataAttributes } from '@/lib/types';

export type LocalTimeProps = DataAttributes & {
    className?: string;
    timezone?: string;
    locale?: string;
    hour12?: boolean;
    /** Static SSR fallback, matching the reference markup. */
    initial?: string;
};

/** Port of `modules/LocalTime.js`: live clock in the header. */
export function LocalTime({
    className,
    timezone = 'Europe/Amsterdam',
    locale = 'en-US',
    hour12 = true,
    initial = siteCopy.header.localTimeInitial,
    ...props
}: LocalTimeProps) {
    const ref = useRef<HTMLDivElement>(null);

    useEffect(() => {
        const element = ref.current;

        if (!element) return;

        let timeout: number | undefined;

        const update = () => {
            element.textContent = new Intl.DateTimeFormat(locale, {
                timeZone: timezone,
                hour: '2-digit',
                minute: '2-digit',
                hour12,
            }).format(new Date());
        };

        const scheduleUpdate = () => {
            const delay = (60 - new Date().getSeconds()) * 1000;

            timeout = window.setTimeout(() => {
                update();
                scheduleUpdate();
            }, delay);
        };

        update();
        scheduleUpdate();

        return () => window.clearTimeout(timeout);
    }, [hour12, locale, timezone]);

    return (
        <div
            ref={ref}
            className={className}
            data-module="local-time"
            data-local-time
            data-timezone={timezone}
            {...props}
        >
            {initial}
        </div>
    );
}
