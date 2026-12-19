'use client';

import { useEffect, useRef } from 'react';

import { PricingCard } from '@/components/blocks/PricingCard';
import { SectionTitle } from '@/components/ui/SectionTitle';
import { ToggleGroup } from '@/components/ui/forms/controls/ToggleGroup';
import { homePricing } from '@/data/pricing';
import { siteCopy } from '@/data/site';
import { initPriceToggle } from '@/lib/priceToggle';
import { cn } from '@/lib/cn';
import type { DataAttributes } from '@/lib/types';

export type PricingSectionProps = DataAttributes & {
    className?: string;
};

/** Quote in home: toggle Mensile/Annuale che alterna due schede prezzo. */
export function PricingSection({ className, ...props }: PricingSectionProps) {
    const rootRef = useRef<HTMLElement>(null);

    useEffect(() => {
        const root = rootRef.current;

        if (!root) return;

        return initPriceToggle(root);
    }, []);

    return (
        <section ref={rootRef} className={cn('', className)} {...props}>
            <div className="container">
                <SectionTitle subtitle={siteCopy.pricing.subtitle} title={siteCopy.pricing.title}>
                    <div className="text-10 md:text-12 leading-100 tracking-2 font-medium">
                        {siteCopy.pricing.brand}
                    </div>
                </SectionTitle>

                <div data-anim="slide-up delay-1" className="grid-main pt-5 sm:pt-10 lg:pt-20 xl:pt-15">
                    <div className="col-span-full xl:col-[4/-1]">
                        <ToggleGroup
                            data-module="toggle-group"
                            data-toggle-group="pricing"
                            role="group"
                            aria-label={siteCopy.pricing.optionsLabel}
                            name={siteCopy.pricing.toggleName}
                            options={[...siteCopy.pricing.options]}
                        />
                    </div>
                </div>

                <div data-anim="slide-up delay-1" className="grid-main pt-10">
                    <PricingCard
                        data={homePricing[0]}
                        className="col-span-full row-start-1 transition-all duration-400"
                        data-toggle-group-target="pricing"
                        data-toggle-group-option={siteCopy.pricing.options[0]}
                        data-toggle-group-class="opacity-0 pointer-events-none"
                    />

                    <PricingCard
                        data={homePricing[1]}
                        className="col-span-full row-start-1 transition-all duration-400 opacity-0 pointer-events-none"
                        data-toggle-group-target="pricing"
                        data-toggle-group-option={siteCopy.pricing.options[1]}
                        data-toggle-group-class="opacity-0 pointer-events-none"
                    />
                </div>
            </div>
        </section>
    );
}
