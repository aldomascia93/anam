import type { ChangeEventHandler, LabelHTMLAttributes } from 'react';

import { cn } from '@/lib/cn';
import type { DataAttributes } from '@/lib/types';

export type SwitchProps = DataAttributes &
    Omit<LabelHTMLAttributes<HTMLLabelElement>, 'onChange'> & {
        inputClass?: string;
        defaultChecked?: boolean;
        checked?: boolean;
        onChange?: ChangeEventHandler<HTMLInputElement>;
        /** Visually hidden label for the checkbox (theme toggle, pricing add-on). */
        label?: string;
    };

/** Theme/settings switch. */
export function Switch({ className, inputClass, defaultChecked, checked, onChange, label, ...props }: SwitchProps) {
    return (
        <label className={cn('switch', className)} data-cursor="" {...props}>
            <span className="relative">
                <input
                    type="checkbox"
                    className={cn('sr-only', inputClass)}
                    defaultChecked={defaultChecked}
                    checked={checked}
                    onChange={onChange}
                />
                <span className="switch__item" />
            </span>

            {label ? <span className="sr-only">{label}</span> : null}
        </label>
    );
}
