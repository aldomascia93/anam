import type { PricingPlan } from '@/data/pricing';
import { Button } from '@/components/ui/Button';
import { Switch } from '@/components/ui/forms/controls/Switch';
import { siteCopy } from '@/data/site';
import { cn } from '@/lib/cn';
import { routes } from '@/lib/routes';
import type { DataAttributes } from '@/lib/types';

export type PricingCardProps = DataAttributes & {
    className?: string;
    data: PricingPlan;
};

/** Scheda prezzo con opzione aggiuntiva (switch che aggiorna il totale). */
export function PricingCard({ className, data, ...props }: PricingCardProps) {
    return (
        <div className={cn('grid-main gap-1 drop-shadow-card-1', className)} {...props}>
            <div className="col-span-full lg:col-span-3 order-2 lg:order-1">
                <div className="flex lg:flex-col max-md:flex-col justify-between h-full rounded-24 bg-card-1 p-6 py-7 md:p-8 lg:p-10">
                    <div>
                        <h3 className="text-18 md:text-20 font-medium">{data.addonTitle}</h3>

                        <div className="max-w-[340px] leading-150 text-body-1 mt-4 lg:mt-6">
                            {data.addonText}
                        </div>
                    </div>

                    <div className="flex flex-wrap items-center gap-5 max-md:mt-8 lg:mt-12">
                        <div className="text-20 md:text-28 font-medium -tracking-2">
                            +{data.toggleAddedPrice}
                        </div>

                        <Switch
                            data-module="toggle-content"
                            data-toggle-name={data.toggleName}
                            label={`${siteCopy.pricing.addLabel} ${data.addonTitle}`}
                        />
                    </div>
                </div>
            </div>

            <div className="col-span-full lg:col-span-9 order-1 lg:order-2">
                <div className="flex flex-col rounded-24 bg-card-1">
                    <div className="p-6 md:p-8 lg:px-10">
                        <div className="flex justify-between items-center font-medium leading-100 -tracking-2">
                            <div className="text-16 sm:text-20">{data.title}</div>

                            <div className="size-1.5 rounded-full bg-current" />
                        </div>
                    </div>

                    <div className="w-full h-px bg-line-1" />

                    <div className="p-6 py-7 md:p-8 lg:p-10">
                        <div className="grid sm:grid-cols-[0.8fr_1fr] sm:gap-x-10 md:gap-x-20 2xl:gap-x-45">
                            <div>
                                <div className="flex items-end gap-1">
                                    <span
                                        className="relative whitespace-nowrap text-40 lg:text-56 leading-100 font-medium -tracking-2"
                                        data-toggle-target={data.toggleName}
                                        data-toggle-default={data.price}
                                        data-toggle-checked={data.toggleChecked}
                                        data-toggle-animate
                                    >
                                        {data.price}
                                    </span>

                                    <span className="text-content-1 ml-0.5">
                                        {data.priceDescription}
                                    </span>
                                </div>

                                <p className="leading-150 mt-5 md:mt-8">{data.text}</p>
                            </div>

                            <div className="flex flex-col gap-1 sm:gap-2 mt-8 sm:mt-0">
                                {data.included.map((item) => (
                                    <div
                                        key={item}
                                        className="flex items-center gap-2 text-14 md:text-16"
                                    >
                                        <div className="size-1.5 rounded-full bg-current/50" />
                                        <div>{item}</div>
                                    </div>
                                ))}
                            </div>

                            <div className="max-sm:order-2 self-end max-w-[36ch] text-12 uppercase leading-150 tracking-2 text-content-1 mt-8 lg:mt-0">
                                {data.textSmall}
                            </div>

                            <Button
                                href={routes.contact}
                                className="-lg -solid -button-type-1 mt-10 md:mt-15 lg:mt-20"
                            >
                                {data.buttonTitle}
                            </Button>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
