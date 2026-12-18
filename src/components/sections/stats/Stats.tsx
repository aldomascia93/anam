import type { Stat } from '@/data/stats';
import { cn } from '@/lib/cn';
import type { DataAttributes } from '@/lib/types';

export type StatsProps = DataAttributes & {
    data: readonly Stat[];
    variant?: 'md' | 'lg';
    className?: string;
};

const variants = {
    md: 'text-18 font-medium mt-6 md:mt-10',
    lg: 'max-w-[16ch] text-14 md:text-18 leading-120 font-medium mt-4',
} as const;

/** Numbered stats grid. Port of `sections/Stats.astro`. */
export function Stats({ data, variant = 'md', className, ...props }: StatsProps) {
    return (
        <section className={cn(className)} {...props}>
            <div data-anim-container className="container">
                <div className="grid-main gap-x-5 sm:gap-x-8 gap-y-8 sm:gap-y-10">
                    {data.map((item, index) => (
                        <div key={`${item.number}-${index}`} className="col-span-6 lg:col-span-3">
                            <div>
                                <div
                                    data-anim={`slide-up delay-${index * 2}`}
                                    className="text-60 sm:text-80 md:text-80 xl:text-100 2xl:text-120 leading-100 -tracking-3 font-medium"
                                    data-number
                                >
                                    {item.number}
                                </div>

                                <h3
                                    data-anim={`split-text delay-${index * 2 + 2}`}
                                    className={variants[variant]}
                                >
                                    {item.title}
                                </h3>

                                {item.text ? (
                                    <p
                                        data-anim={`split-text delay-${index * 2 + 2}`}
                                        className="max-w-[26ch] mt-4"
                                    >
                                        {item.text}
                                    </p>
                                ) : null}
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
