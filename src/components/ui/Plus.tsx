import type { HTMLAttributes } from 'react';

import { cn } from '@/lib/cn';
import type { DataAttributes } from '@/lib/types';

export type PlusProps = DataAttributes &
    HTMLAttributes<HTMLDivElement> & {
    /** Token (`xs`…`lg`) or a custom size class. */
    size?: string;
    /** Token (`sm`…`lg`) or a custom border-width class. */
    line?: string;
    color?: string;
};

const sizes: Record<string, string> = {
    xs: 'size-3 md:size-4',
    sm: 'size-4 md:size-5',
    md: 'size-5 lg:size-7',
    lg: 'size-10',
};

const lineThickness: Record<string, string> = {
    sm: 'border-[1px]',
    md: 'border-[1.5px]',
    lg: 'border-[2px]',
};

/** Plus sign drawn with two borders; used as a decorative marker. */
export function Plus({ className, size = 'md', line = 'md', color = 'text-line-2', ...props }: PlusProps) {
    const sizeFinal = sizes[size] ?? size;
    const lineFinal = lineThickness[line] ?? line;

    return (
        <div className={cn('relative flex justify-center items-center', sizeFinal, color, className)} {...props}>
            <div className={cn('w-full border-current', lineFinal)} />
            <div className={cn('absolute w-full rotate-90 border-current', lineFinal)} />
        </div>
    );
}
