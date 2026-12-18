import type { TextareaHTMLAttributes } from 'react';

import { cn } from '@/lib/cn';
import type { DataAttributes } from '@/lib/types';

export type TextareaProps = DataAttributes & TextareaHTMLAttributes<HTMLTextAreaElement>;

/** Underlined textarea. */
export function Textarea({ className, ...props }: TextareaProps) {
    return <textarea className={cn('max-w-full w-full border-b border-line-2 py-8', className)} {...props} />;
}
