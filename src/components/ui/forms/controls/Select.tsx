import type { ReactNode, SelectHTMLAttributes } from 'react';

import type { DataAttributes } from '@/lib/types';

export type SelectProps = DataAttributes &
    SelectHTMLAttributes<HTMLSelectElement> & {
        options?: string[];
        children?: ReactNode;
    };

/** Native select fed by a plain string list. */
export function Select({ options = [], children, ...props }: SelectProps) {
    return (
        <select {...props}>
            {options.map((option) => (
                <option key={option} value={option}>
                    {option}
                </option>
            ))}
            {children}
        </select>
    );
}
