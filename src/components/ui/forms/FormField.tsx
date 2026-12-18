import type { InputHTMLAttributes, ReactNode, TextareaHTMLAttributes } from 'react';

import { cn } from '@/lib/cn';
import type { DataAttributes } from '@/lib/types';

import { Input } from './controls/Input';
import { Textarea } from './controls/Textarea';

type FieldBase = DataAttributes & {
    className?: string;
    label?: ReactNode;
    name: string;
};

export type FormFieldProps =
    | (FieldBase & { control?: 'input' } & InputHTMLAttributes<HTMLInputElement>)
    | (FieldBase & { control: 'textarea' } & TextareaHTMLAttributes<HTMLTextAreaElement>);

/** Label + single form control. */
export function FormField(props: FormFieldProps) {
    const { className, control = 'input', label, name, ...rest } = props;
    const required = 'required' in rest ? rest.required : false;

    return (
        <div className={cn('', className)}>
            {label ? (
                <label className="text-16 leading-100 font-medium">
                    {label}
                    {required ? <span className="text-red-500">*</span> : null}
                </label>
            ) : null}

            {control === 'textarea' ? (
                <Textarea name={name} {...(rest as TextareaHTMLAttributes<HTMLTextAreaElement>)} />
            ) : (
                <Input name={name} {...(rest as InputHTMLAttributes<HTMLInputElement>)} />
            )}
        </div>
    );
}
