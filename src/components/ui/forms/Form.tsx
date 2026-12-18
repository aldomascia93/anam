import type { FormHTMLAttributes } from 'react';

import type { DataAttributes } from '@/lib/types';

export type FormProps = DataAttributes & FormHTMLAttributes<HTMLFormElement>;

/** Base form element. Submit logic is ported in P9; markup and hooks are already here. */
export function Form({
    action = '',
    method = 'POST',
    className,
    autoComplete = 'off',
    noValidate = true,
    ...props
}: FormProps) {
    return (
        <form
            className={className}
            data-contact-form
            action={action}
            method={method}
            autoComplete={autoComplete}
            noValidate={noValidate}
            {...props}
        />
    );
}
