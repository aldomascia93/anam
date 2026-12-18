import type { AnchorHTMLAttributes, ButtonHTMLAttributes, ReactNode } from 'react';

import { cn } from '@/lib/cn';
import type { DataAttributes } from '@/lib/types';

type SharedProps = DataAttributes & {
    className?: string;
    children?: ReactNode;
};

type CircleAsLink = SharedProps &
    Omit<AnchorHTMLAttributes<HTMLAnchorElement>, 'className' | 'children'> & {
        href: string;
    };

type CircleAsButton = SharedProps &
    Omit<ButtonHTMLAttributes<HTMLButtonElement>, 'className' | 'children'> & {
        href?: undefined;
    };

export type ButtonCircleProps = CircleAsLink | CircleAsButton;

/** Round icon button with the text-slide hover. */
export function ButtonCircle({ className, children, ...props }: ButtonCircleProps) {
    const classes = cn(
        'button xl:size-18 md:size-15 size-12 rounded-full border border-line-2 hover-textSlide',
        className,
    );

    if (props.href !== undefined) {
        return (
            <a {...props} className={classes}>
                {children}
            </a>
        );
    }

    return (
        <button {...props} className={classes}>
            {children}
        </button>
    );
}
