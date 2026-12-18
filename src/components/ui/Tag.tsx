import type { HTMLAttributes, ReactNode } from 'react';

import { cn } from '@/lib/cn';
import type { DataAttributes } from '@/lib/types';

export type TagProps = HTMLAttributes<HTMLDivElement> &
    DataAttributes & {
        /** Tag label; `children` works as well. */
        text?: ReactNode;
    };

/** Small outlined tag. */
export function Tag({ text, className, children, ...props }: TagProps) {
    return (
        <div
            className={cn(
                'text-12 sm:text-14 leading-100 font-medium rounded-full border border-line-1 py-1 sm:py-2 px-2 sm:px-3',
                className,
            )}
            {...props}
        >
            {text ?? children}
        </div>
    );
}
