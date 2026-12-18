'use client';

import { Fragment } from 'react';

import { siteCopy } from '@/data/site';
import { cn } from '@/lib/cn';
import type { DataAttributes } from '@/lib/types';

import { Plus } from '../ui/Plus';
import { MarqueeLayout } from './marquee/MarqueeLayout';

export type MarqueeProps = DataAttributes & {
    className?: string;
    wrapperClass?: string;
    variant?: keyof typeof variants;
    delimeter?: 'dot' | 'plus';
    text?: string | readonly string[];
};

const variants = {
    stack: 'text-100 md:text-120 lg:text-200',
    md: 'text-80 md:text-120 lg:text-160',
    lg: 'text-80 md:text-140 lg:text-200',
    xl: 'text-80 md:text-140 lg:text-240',
    portfolioSingleTitle: 'text-80 md:text-200',
    portfolioScroll1: 'text-80 md:text-160',
    portfolioScroll2: 'text-80 md:text-300',
    hero: 'text-80 md:text-320',
    home1: 'text-80 md:text-120 lg:text-160',
    fullScreenStack: 'text-[20vh]',
} as const;

/**
 * Text marquee. Port of `components/blocks/MarqueeText.astro`, which composes
 * the shared `MarqueeLayout` track.
 */
export function Marquee({
    className,
    wrapperClass = 'flex items-center',
    variant = 'lg',
    delimeter = 'plus',
    text = siteCopy.marquee,
    ...props
}: MarqueeProps) {
    const items = Array.isArray(text) ? text : [text];

    return (
        <MarqueeLayout className={className} wrapperClass={wrapperClass} {...props}>
            {items.map((item, index) => (
                <Fragment key={index}>
                    <div
                        className={cn(
                            'whitespace-nowrap leading-120 -tracking-4 font-medium',
                            variants[variant],
                        )}
                    >
                        {item}
                    </div>

                    {delimeter === 'dot' ? (
                        <div className="flex shrink-0 size-4 md:size-6 rounded-full bg-current mx-6 sm:mx-10" />
                    ) : null}

                    {delimeter === 'plus' ? (
                        <Plus
                            size=""
                            color="text-current"
                            line="border-3 md:border-4"
                            className="shrink-0 size-8 md:size-12 mx-6 sm:mx-10"
                        />
                    ) : null}
                </Fragment>
            ))}
        </MarqueeLayout>
    );
}
