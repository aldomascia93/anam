import Link from 'next/link';
import type { Route } from 'next';
import type { AnchorHTMLAttributes, ButtonHTMLAttributes, ReactNode } from 'react';

import { cn } from '@/lib/cn';
import type { DataAttributes } from '@/lib/types';

type SharedProps = DataAttributes & {
    className?: string;
    children?: ReactNode;
};

type ButtonAsLink = SharedProps &
    Omit<AnchorHTMLAttributes<HTMLAnchorElement>, 'className' | 'children'> & {
        href: string;
        /** Passed to `next/link`; set `false` while the target route is not ported. */
        prefetch?: boolean;
    };

type ButtonAsButton = SharedProps &
    Omit<ButtonHTMLAttributes<HTMLButtonElement>, 'className' | 'children'> & {
        href?: undefined;
    };

export type ButtonProps = ButtonAsLink | ButtonAsButton;

/**
 * Pill button with the text-slide hover. Renders `<a>` when `href` is set,
 * otherwise `<button>`. Size/colour variants come from `core/button.css`
 * (`-sm`, `-md`, `-lg`, `-solid`, `-outline`, `-button-type-*`).
 */
export function Button({ className, children, ...props }: ButtonProps) {
    const classes = cn('button whitespace-nowrap hover-textSlide', className);

    const content = (
        <>
            <span className="hover-textSlide__wrap">
                <span className="hover-textSlide__text">{children}</span>
            </span>
            <span className="hover-textSlide__dot size-1.5 md:size-2 rounded-full bg-current" />
        </>
    );

    if (props.href !== undefined) {
        // Internal routes go through `next/link` so the custom curtain transition runs.
        if (props.href.startsWith('/')) {
            const { href, ...rest } = props;

            return (
                <Link href={href as Route} {...rest} className={classes}>
                    {content}
                </Link>
            );
        }

        return (
            <a {...props} className={classes}>
                {content}
            </a>
        );
    }

    return (
        <button {...props} type={props.type ?? 'button'} className={classes}>
            {content}
        </button>
    );
}
