import type { ReactNode } from 'react';

import { cn } from '@/lib/cn';
import type { DataAttributes } from '@/lib/types';

export type BlogContentProps = DataAttributes & {
    className?: string;
    children?: ReactNode;
};

/** Typographic wrapper for the article body. Port of `blogPage/BlogContent.astro`. */
export function BlogContent({ className, children, ...props }: BlogContentProps) {
    return (
        <div
            className={cn(
                '[&_p]:text-18 md:[&_p]:text-24 [&_p]:leading-160 [&_p]:text-content-base/80',
                className,
            )}
            {...props}
        >
            {children}
        </div>
    );
}
