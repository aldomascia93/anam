"use client";

import { useEffect, useRef } from "react";

import { PricingCard2 } from "@/components/blocks/PricingCard2";
import { ToggleGroup } from "@/components/ui/forms/controls/ToggleGroup";
import { pricingSwitch1 } from "@/data/pricing";
import { siteCopy } from "@/data/site";
import { initPriceToggle } from "@/lib/priceToggle";
import { cn } from "@/lib/cn";

export type PricingPlansProps = {
  className?: string;
};

/** Pacchetti di `/quote` (1 corso, 2 corsi, Open) con toggle Mensile/Annuale. */
export function PricingPlans({ className }: PricingPlansProps) {
  const rootRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const root = rootRef.current;

    if (!root) return;

    return initPriceToggle(root);
  }, []);

  return (
    <div ref={rootRef} className={cn(className)}>
      <div className="flex justify-center" data-anim="slide-up delay-1">
        <ToggleGroup
          data-module="toggle-content"
          data-toggle-name="pricing"
          role="group"
          aria-label={siteCopy.pricing.optionsLabel}
          name={siteCopy.pricing.toggleName}
          options={[...siteCopy.pricing.options]}
        />
      </div>

      <div className="grid-main max-lg:gap-1 lg:gap-20 xl:gap-24 2xl:gap-1 drop-shadow-card-1 mt-8 lg:mt-12">
        {pricingSwitch1.map((plan, index) => (
          <div
            key={plan.title}
            className="col-span-full sm:col-span-6 lg:col-span-4"
          >
            <PricingCard2
              data={plan}
              index={index + 1}
              className="bg-card-1"
              padding="py-8 px-7 sm:p-8 lg:p-10"
            />
          </div>
        ))}
      </div>
    </div>
  );
}
