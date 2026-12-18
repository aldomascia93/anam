import type { HTMLAttributes, ReactNode } from 'react';

import { cn } from '@/lib/cn';
import type { DataAttributes } from '@/lib/types';

import { Subtitle } from './Subtitle';

export type SectionTitleProps = Omit<HTMLAttributes<HTMLDivElement>, 'title'> &
    DataAttributes & {
    variant?: 'md' | 'lg';
    title?: ReactNode;
    /** Rendered inside the standard `<Subtitle>` (dot + uppercase label). */
    subtitle?: ReactNode;
    /** Replaces the whole subtitle block — equivalent of Astro's `slot="subtitle"`. */
    subtitleSlot?: ReactNode;
    text?: ReactNode;
    titleClass?: string;
};

const titleSizes = {
    md: 'text-40 sm:text-60 xl:text-80 leading-95 -tracking-3',
    lg: 'text-60 sm:text-72 md:text-80 lg:text-100 xl:text-120',
} as const;

/** Three-column section heading: label, title, action slot. */
export function SectionTitle({
    variant = 'lg',
    title,
    subtitle,
    subtitleSlot,
    text,
    titleClass,
    className,
    children,
    ...props
}: SectionTitleProps) {
    return (
        <div className={cn('grid-main', className)} {...props}>
            <div className="col-span-full lg:col-span-3">
                {subtitleSlot ?? <Subtitle className="lg:pt-4 mb-5 xl:mb-0">{subtitle}</Subtitle>}
            </div>

            <div className="col-span-full md:col-span-9 lg:col-span-7">
                <h2 className={cn(titleSizes[variant], titleClass)}>{title}</h2>
                {text ? <p className="max-w-[300px] mt-5 md:mt-6 lg:mt-8">{text}</p> : null}
            </div>

            <div className="col-span-full md:col-span-3 lg:col-span-2">
                <div className="flex md:justify-end max-lg:items-end h-full pt-6 md:pt-0 xl:pt-4">{children}</div>
            </div>
        </div>
    );
}
