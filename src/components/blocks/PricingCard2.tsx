import { Button } from '@/components/ui/Button';
import type { PricingSwitchPlan } from '@/data/pricing';
import { cn } from '@/lib/cn';
import { routes } from '@/lib/routes';
import type { DataAttributes } from '@/lib/types';

export type PricingCard2Props = DataAttributes & {
    data: PricingSwitchPlan;
    index?: number;
    className?: string;
    /** Padding for both blocks, e.g. `py-8 px-7 sm:p-8 lg:p-10`. */
    padding?: string;
};

/** Port of `blocks/pricing/PricingCard2.astro`. */
export function PricingCard2({
    data,
    index = 1,
    className,
    padding,
    ...props
}: PricingCard2Props) {
    return (
        <div className={cn('rounded-24', className)} {...props}>
            <div className={padding}>
                {/* Reference typo: `items-centr` is inert, kept for 1:1 parity. */}
                <div className="flex justify-between items-centr">
                    <div className="text-24 md:text-28 leading-100 -tracking-2 font-medium">
                        {data.title}
                    </div>

                    <div className="text-12 md:text-14 text-body-1">
                        {String(index).padStart(2, '0')}
                    </div>
                </div>

                <p className="max-w-[44ch] mt-3 md:mt-5">{data.text}</p>
            </div>

            <div className="w-full h-px bg-line-1" />

            <div className={padding}>
                <div className="flex items-end gap-1">
                    <span
                        className="relative whitespace-nowrap text-40 lg:text-52 leading-100 -tracking-3 font-medium"
                        data-toggle-target="pricing"
                        data-toggle-monthly={data.priceMonthly}
                        data-toggle-per-project={data.priceProject}
                        data-toggle-animate
                    >
                        {data.price}
                    </span>

                    <span
                        className="relative whitespace-nowrap font-medium text-content-1"
                        data-toggle-target="pricing"
                        data-toggle-monthly={data.descriptionMonthly}
                        data-toggle-per-project={data.descriptionProject}
                        data-toggle-animate
                    >
                        {data.priceDescription}
                    </span>
                </div>

                <div className="text-12 tracking-2 uppercase font-medium text-content-1 mt-8 lg:mt-10">
                    What&apos;s included:
                </div>

                <div className="space-y-1 md:space-y-2 mt-3 md:mt-4">
                    {data.included.map((item) => (
                        <div key={item} className="flex items-center gap-2">
                            <div className="size-1 md:size-1.5 rounded-full bg-current opacity-50" />
                            <div className="text-15 lg:text-18 text-title-1">{item}</div>
                        </div>
                    ))}
                </div>

                <Button
                    href={routes.contact}
                    className="-lg -solid -button-type-1 -px-0 w-full mt-8 md:mt-12"
                >
                    {data.buttonTitle}
                </Button>
            </div>
        </div>
    );
}
