import { Plus } from '@/components/ui/Plus';
import type { FaqQuestion } from '@/data/faq';
import { cn } from '@/lib/cn';
import type { DataAttributes } from '@/lib/types';

import { Accordion } from './Accordion';

export type FaqProps = DataAttributes & {
    faq: readonly FaqQuestion[];
    className?: string;
};

/** FAQ accordion. Port of `blocks/Faq.astro` on top of the shared `Accordion`. */
export function Faq({ faq, className, ...props }: FaqProps) {
    return (
        <Accordion
            className={cn('faq', className)}
            itemClassName="border-b border-line-1"
            items={faq.map((item) => ({
                trigger: (
                    <div className="cursor-pointer flex justify-between items-center w-full py-6 sm:py-8">
                        <div className="text-16 md:text-20 leading-120 font-medium -tracking-2 text-title-1">{item.title}</div>

                        <div className="relative">
                            <Plus
                                size=""
                                line="sm"
                                className="size-3 sm:size-4.5 transition-all duration-400 ease-(--ease-power4-out) in-data-[accordion-item='open']:opacity-0 in-data-[accordion-item='open']:-rotate-45"
                            />

                            <div className="absolute-center transition-all duration-400 ease-(--ease-power4-out) rotate-45 opacity-0 in-data-[accordion-item='open']:opacity-100 in-data-[accordion-item='open']:rotate-0">
                                <div className="w-3 sm:w-4.5 h-0.5 bg-line-2" />
                            </div>
                        </div>
                    </div>
                ),
                content: (
                    <div className="pb-8">
                        <p className="max-w-[72ch] lg:text-18">{item.text}</p>
                    </div>
                ),
            }))}
            {...props}
        />
    );
}
