import type { ButtonHTMLAttributes } from 'react';

import { cn } from '@/lib/cn';
import type { DataAttributes } from '@/lib/types';

export type PlayProps = DataAttributes &
    ButtonHTMLAttributes<HTMLButtonElement> & {
        size?: 'sm' | 'md' | 'lg';
    };

const sizes = {
    sm: { button: 'size-15', icon: 'size-6' },
    md: { button: 'size-20', icon: 'size-8' },
    lg: { button: 'size-15 lg:size-25', icon: 'size-6 lg:size-10' },
} as const;

/** Round play button with a CSS triangle. */
export function Play({ className, size = 'md', ...props }: PlayProps) {
    const sizeValue = sizes[size];

    return (
        <button
            type="button"
            className={cn(
                'flex justify-center items-center rounded-full bg-white/20',
                sizeValue.button,
                className,
            )}
            {...props}
        >
            <span
                className={cn(
                    'bg-white [clip-path:polygon(20%_0%,20%_100%,100%_50%)] ml-0.5',
                    sizeValue.icon,
                )}
            />
        </button>
    );
}
