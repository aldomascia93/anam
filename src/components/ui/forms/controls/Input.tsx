import type { InputHTMLAttributes } from 'react';

import { cn } from '@/lib/cn';
import type { DataAttributes } from '@/lib/types';

export type InputProps = DataAttributes & InputHTMLAttributes<HTMLInputElement>;

/** Underlined text input. */
export function Input({ className, ...props }: InputProps) {
    return <input className={cn('max-w-full w-full border-b border-line-2 py-8', className)} {...props} />;
}
