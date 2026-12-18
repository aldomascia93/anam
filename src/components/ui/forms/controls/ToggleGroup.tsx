import type { HTMLAttributes } from 'react';

import { cn } from '@/lib/cn';
import type { DataAttributes } from '@/lib/types';

export type ToggleGroupProps = DataAttributes &
    Omit<HTMLAttributes<HTMLDivElement>, 'onChange'> & {
        name: string;
        options: string[];
    };

/**
 * Segmented control. The sliding thumb and price switching are wired in P6;
 * the data hooks (`data-price-switch*`) are kept so CSS and behaviour match.
 */
export function ToggleGroup({ className, name, options, 'data-module': dataModule, ...props }: ToggleGroupProps) {
    const modules = ['price-switch', dataModule].filter(Boolean).join(' ');

    return (
        <div className={cn('toggleGroup', className)} data-price-switch data-module={modules} {...props}>
            <div className="relative flex">
                <div className="toggleGroup__thumb" data-price-switch-thumb />

                {options.map((option, index) => (
                    <label className="toggleGroup__item" data-price-switch-item data-cursor="" key={option}>
                        <input
                            className="sr-only"
                            type="radio"
                            name={name}
                            value={option}
                            defaultChecked={index === 0}
                        />

                        {option}
                    </label>
                ))}
            </div>
        </div>
    );
}
