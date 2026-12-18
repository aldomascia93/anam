import type { ReactNode } from 'react';

import { cn } from '@/lib/cn';
import type { DataAttributes } from '@/lib/types';

export type SurfaceCardProps = DataAttributes & {
    className?: string;
    variant?: 'xs' | 'sm' | 'md';
    /** Background/media layer — Astro's `slot="surface"`. */
    surface?: ReactNode;
    children?: ReactNode;
};

const variants = {
    xs: 'rounded-16 sm:rounded-24 p-4 sm:p-7 md:p-8',
    sm: 'rounded-16 sm:rounded-24 p-4 sm:p-7 md:p-8',
    md: 'rounded-20 sm:rounded-24 p-7 sm:p-7 md:p-8',
} as const;

/** Card shell with a media layer behind the content. Port of `SurfaceCard.astro`. */
export function SurfaceCard({ variant = 'sm', surface, className, children, ...props }: SurfaceCardProps) {
    return (
        <div className={cn('overflow-clip relative z-0', variants[variant], className)} {...props}>
            <div className="absolute inset-0 -z-1">{surface}</div>

            {children}
        </div>
    );
}
