import type { ReactNode } from 'react';

import { cn } from '@/lib/cn';
import type { DataAttributes } from '@/lib/types';

import { Glare } from '../Glare';

export type PageHeroData = {
    title: string;
    subtitle?: string;
    text?: string;
};

export type PageHeroProps = DataAttributes & {
    data: PageHeroData;
    /** `default` is the reference default (`PageHeroDefault.astro`). */
    variant?: 'center' | 'default';
    className?: string;
    titleClass?: string;
    textClass?: string;
    /** Slot rendered after the hero (both variants). */
    children?: ReactNode;
    /** Default variant only: the `content` slot inside the text column. */
    content?: ReactNode;
};

/**
 * Inner-page hero. Port of `components/blocks/pageHero/PageHero.astro` with
 * both variants: `PageHeroDefault.astro` and `PageHeroCenter.astro`.
 */
export function PageHero({
    data,
    variant = 'default',
    className,
    titleClass = 'max-w-[14ch]',
    textClass = 'max-w-[40ch]',
    children,
    content,
    ...props
}: PageHeroProps) {
    if (variant === 'default') {
        return (
            <section
                data-anim-container
                className={cn(
                    'overflow-clip relative z-0 pt-30 md:pt-50 xl:pt-60 pb-10 sm:pb-20 lg:pb-30',
                    className,
                )}
                {...props}
            >
                <Glare className="top-0 left-1/2 -translate-y-1/2 -translate-x-1/2" />

                <div className="container">
                    <h1
                        data-anim="split-text"
                        className="text-60 sm:text-80 md:text-140 xl:text-160 leading-95 font-medium -tracking-4"
                    >
                        {data.title}
                    </h1>

                    <div data-anim="line" className="h-px w-full my-4 sm:my-10 lg:my-15" />

                    <div className="grid-main gap-y-10">
                        <div className="col-span-full md:col-span-6">
                            <div
                                data-anim="slide-up delay-1"
                                className="text-10 lg:text-12 leading-100 tracking-2 uppercase font-medium text-content-1"
                            >
                                {data.subtitle}
                            </div>
                        </div>

                        <div className="col-span-full md:col-span-6 lg:col-span-5 xl:col-span-4">
                            {data.text ? (
                                <p data-anim="split-text delay-2" className="lg:text-18">
                                    <span className="inline-block w-[8ch]" /> {data.text}
                                </p>
                            ) : (
                                content
                            )}
                        </div>
                    </div>
                </div>

                {children}
            </section>
        );
    }

    return (
        <section
            data-anim-container
            className={cn(
                'overflow-clip relative z-0 pt-30 lg:pt-50 xl:pt-65',
                className,
            )}
            {...props}
        >
            <Glare className="top-0 left-1/2 -translate-y-1/2 -translate-x-1/2" />

            <div className="container">
                <div className="flex flex-col items-center text-center">
                    <h1
                        data-anim="split-text"
                        className={cn(
                            'text-48 sm:text-60 md:text-80 lg:text-140 leading-90 lg:leading-85 -tracking-3 font-medium',
                            titleClass,
                        )}
                    >
                        {data.title}
                    </h1>

                    <div
                        data-anim="slide-up delay-1"
                        className="size-1.5 rounded-full bg-surface-3 mt-8 md:mt-12 lg:mt-15 xl:mt-18"
                    />

                    {data.text ? (
                        <div data-anim="split-text delay-2" className="mt-6 lg:mt-12">
                            <p className={cn('md:text-20', textClass)}>{data.text}</p>
                        </div>
                    ) : null}
                </div>
            </div>

            {children}
        </section>
    );
}
