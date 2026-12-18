import { cloneElement, type SVGProps } from 'react';

import { icons, type IconName } from '@/icons/icons';
import type { DataAttributes } from '@/lib/types';

export type { IconName };

export type IconProps = DataAttributes &
    SVGProps<SVGSVGElement> & {
        name: IconName;
    };

/**
 * Inline SVG icon rendered on the server.
 * Replaces the runtime `renderIcons()` pass, so markup is identical after hydration.
 */
export function Icon({ name, ...props }: IconProps) {
    const baseProps = {
        'data-icon': name,
        'aria-hidden': true,
        focusable: false,
    } as SVGProps<SVGSVGElement>;

    return cloneElement(icons[name], { ...baseProps, ...props });
}
