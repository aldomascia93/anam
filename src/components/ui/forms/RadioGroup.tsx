import type { FieldsetHTMLAttributes, ReactNode } from 'react';

import { cn } from '@/lib/cn';
import type { DataAttributes } from '@/lib/types';

import { Radio } from './controls/Radio';

export type RadioOption = {
    value: string;
    label: ReactNode;
    checked?: boolean;
    disabled?: boolean;
};

export type RadioGroupProps = DataAttributes &
    FieldsetHTMLAttributes<HTMLFieldSetElement> & {
        label?: ReactNode;
        name: string;
        options?: RadioOption[];
    };

/** Group of pill checkboxes/radios. */
export function RadioGroup({ className, label, name, options = [], ...props }: RadioGroupProps) {
    return (
        <fieldset className={cn('space-y-4', className)} {...props}>
            {label ? <legend className="font-medium">{label}</legend> : null}

            <div className="flex flex-wrap gap-x-2 gap-y-3">
                {options.map((option) => (
                    <Radio
                        key={option.value}
                        name={name}
                        value={option.value}
                        label={option.label}
                        checked={option.checked}
                        disabled={option.disabled}
                    />
                ))}
            </div>
        </fieldset>
    );
}
