import type { HTMLAttributes, ReactNode } from 'react';

import { cn } from '@/lib/cn';
import type { DataAttributes } from '@/lib/types';

export type SubtitleProps = HTMLAttributes<HTMLDivElement> &
    DataAttributes & {
        /** Text alternative to `children`, kept for parity with the Astro version. */
        subtitle?: ReactNode;
    };

/** Small uppercase label with a dot. */
export function Subtitle({ className, children, subtitle, ...props }: SubtitleProps) {
    return (
        <div className={cn('flex items-center gap-1 sm:gap-2', className)} {...props}>
            <div className="size-1 sm:size-1.5 rounded-full bg-current opacity-40" />

            <div className="text-12 md:text-14 leading-120 tracking-2 font-medium uppercase text-current opacity-50">
                {children ?? subtitle}
            </div>
        </div>
    );
}
