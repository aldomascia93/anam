'use client';

import { useEffect, useRef } from 'react';

import { PricingCard2 } from '@/components/blocks/PricingCard2';
import { Subtitle } from '@/components/ui/Subtitle';
import { ToggleGroup } from '@/components/ui/forms/controls/ToggleGroup';
import { home4 } from '@/data/home4';
import { pricingSwitch1 } from '@/data/pricing';
import { cn } from '@/lib/cn';
import { initPriceToggle } from '@/lib/priceToggle';
import type { DataAttributes } from '@/lib/types';

export type PricingSwitchSectionProps = DataAttributes & {
    className?: string;
};

/** Port of the pricing section in `pages/home-4.astro` (`pricing1` + `ToggleGroup`). */
export function PricingSwitchSection({ className, ...props }: PricingSwitchSectionProps) {
    const rootRef = useRef<HTMLElement>(null);

    useEffect(() => {
        const root = rootRef.current;

        if (!root) return;

        return initPriceToggle(root);
    }, []);

    return (
        <section ref={rootRef} className={cn('pt-section-lg pb-section-md', className)} {...props}>
            <div className="container">
                <div
                    data-anim="slide-up delay-1"
                    className="flex flex-col items-center text-center"
                >
                    <Subtitle className="mb-6 md:mb-8">{home4.pricing.subtitle}</Subtitle>

                    <h2 className="text-60 sm:text-72 md:text-80 lg:text-100 xl:text-120">
                        {home4.pricing.title}
                    </h2>

                    <ToggleGroup
                        className="mt-10"
                        data-module="toggle-content"
                        data-toggle-name={home4.pricing.toggleName}
                        name={home4.pricing.toggleName}
                        options={[...home4.pricing.options]}
                    />
                </div>

                <div className="grid-main max-lg:gap-1 lg:gap-20 xl:gap-24 2xl:gap-32 max-lg:drop-shadow-card-1 pt-section-inner-md">
                    {pricingSwitch1.map((plan, index) => (
                        <div
                            key={plan.title}
                            className="col-span-full sm:col-span-6 lg:col-span-4"
                        >
                            <PricingCard2
                                data={plan}
                                index={index + 1}
                                className={cn(
                                    'max-lg:bg-card-1',
                                    index === 1 && 'bg-card-1 lg:drop-shadow-card-1 lg:-mx-10',
                                )}
                                padding={cn(
                                    'py-8 px-7 sm:p-8 lg:p-10',
                                    index !== 1 && 'lg:px-0',
                                )}
                                data-anim={`slide-up delay-${index + 1}`}
                            />
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
