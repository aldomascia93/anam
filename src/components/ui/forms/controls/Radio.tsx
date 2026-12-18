import type { InputHTMLAttributes, ReactNode } from 'react';

import type { DataAttributes } from '@/lib/types';

export type RadioProps = DataAttributes &
    Omit<InputHTMLAttributes<HTMLInputElement>, 'type'> & {
        label: ReactNode;
        /** `true` renders a checkbox, `false` a radio. Matches the Astro default. */
        multiple?: boolean;
    };

/** Pill checkbox/radio with a dot. */
export function Radio({
    label,
    value,
    name,
    checked = false,
    disabled = false,
    multiple = true,
    ...props
}: RadioProps) {
    return (
        <label className="radio" data-cursor="">
            <input
                className="sr-only"
                type={multiple ? 'checkbox' : 'radio'}
                name={name}
                value={value}
                defaultChecked={checked}
                disabled={disabled}
                {...props}
            />

            <span className="radio__wrap">
                <span className="radio__dot" />

                <span>{label}</span>
            </span>
        </label>
    );
}
