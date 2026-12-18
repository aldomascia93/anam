import { StackScroll, type StackScrollOptions } from '@/components/sections/common/StackScroll';
import { Image } from '@/components/ui/Image';
import type { ProcessStep } from '@/data/steps';
import { cn } from '@/lib/cn';
import type { DataAttributes } from '@/lib/types';

export type StepsScrollSection2Props = DataAttributes & {
    className?: string;
    data: readonly ProcessStep[];
    options?: StackScrollOptions;
};

/**
 * Stacked process steps. Port of `sections/scroll/StepsScrollSection2.astro`
 * (`sequence3` layout + `steps2` data).
 */
export function StepsScrollSection2({ className, data, options, ...props }: StepsScrollSection2Props) {
    return (
        <StackScroll className={cn('', className)} options={options} {...props}>
            {data.map((step, index) => (
                <div key={step.title} className="bg-section-1 pt-5 lg:pt-8" data-content>
                    <div data-anim-container className="grid-main gap-y-8">
                        <div className="col-span-full lg:col-span-3 hidden lg:block">
                            <div
                                data-anim="slide-up"
                                className="flex items-center gap-4 leading-100 font-medium text-content-1"
                            >
                                <span>Step</span>
                                <span>{String(index + 1).padStart(2, '0')}.</span>
                            </div>
                        </div>

                        <div className="col-span-full lg:col-span-5">
                            <div>
                                <h3 data-anim="split-text" className="text-32 lg:text-48 font-medium">
                                    {step.title}
                                </h3>

                                <p
                                    data-anim="split-text delay-1"
                                    className="max-w-[32ch] text-16 mt-4 md:mt-8 lg:mt-12"
                                >
                                    {step.text}
                                </p>
                            </div>
                        </div>

                        <div className="col-span-full lg:col-span-4 justify-items-end">
                            <div
                                data-anim="img-center"
                                className="relative overflow-clip lg:max-w-[420px] w-full aspect-4/3 lg:aspect-3/4 rounded-16 lg:rounded-24"
                            >
                                <Image
                                    src={step.img}
                                    alt={step.alt}
                                    sizes="(min-width: 1024px) 420px, 100vw"
                                    className="size-full object-cover"
                                />
                            </div>
                        </div>
                    </div>
                </div>
            ))}
        </StackScroll>
    );
}
